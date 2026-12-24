"""Run the fixed Nubo public-web answer panel using the OpenAI Responses API.

The optional local research command uses OPENAI_API_KEY. It does not run in CI.
Raw answers and tool evidence are saved under the ignored exports directory.
"""

import argparse
import concurrent.futures
import json
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PANEL = ROOT / 'docs/seo/geo-retrieval-2026-12-23.json'
MODEL = 'gpt-5.4-mini-2026-03-17'
INSTRUCTIONS = ('Use current public web search for a US parent. Answer the question directly, '
                'in at most 300 words, with links to supporting sources. Recommend products only where supported.')


def run(item, model, output):
    destination = output / (item['id'] + '.json')
    if destination.exists():
        previous = json.loads(destination.read_text(encoding='utf-8'))
        if previous.get('prompt') == item['q'] and previous.get('response', {}).get('model') == model:
            return item['id'], 'already saved'
        return item['id'], 'existing result uses a different prompt or model'
    body = {
        'model': model,
        'store': False,
        'input': item['q'],
        'instructions': INSTRUCTIONS,
        'tools': [{
            'type': 'web_search',
            'search_context_size': 'medium',
            'user_location': {'type': 'approximate', 'country': 'US'},
        }],
        'tool_choice': 'required',
        'reasoning': {'effort': 'low'},
        'max_output_tokens': 4500,
        'include': ['web_search_call.action.sources'],
    }
    request = urllib.request.Request(
        'https://api.openai.com/v1/responses',
        data=json.dumps(body).encode(),
        headers={'Authorization': 'Bearer ' + os.environ['OPENAI_API_KEY'],
                 'Content-Type': 'application/json'},
    )
    try:
        with urllib.request.urlopen(request, timeout=180) as result:
            response = json.load(result)
    except urllib.error.HTTPError as error:
        return item['id'], f'HTTP {error.code}'
    except (OSError, ValueError) as error:
        return item['id'], type(error).__name__
    record = {
        'prompt_id': item['id'], 'prompt': item['q'], 'instructions': INSTRUCTIONS,
        'run_at': datetime.now(timezone.utc).isoformat(), 'response': response,
    }
    if response.get('status') != 'completed':
        destination = destination.with_suffix('.incomplete.json')
    destination.write_text(json.dumps(record, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    return item['id'], response.get('status', 'unknown')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / 'exports' / 'geo-benchmark' / datetime.now(timezone.utc).strftime('%Y-%m-%d'))
    parser.add_argument('--model', default=MODEL)
    parser.add_argument('prompt_ids', nargs='*', help='Specific prompt IDs, e.g. G01 G03 B01. Omit for the full 28-answer panel.')
    args = parser.parse_args()
    if not os.environ.get('OPENAI_API_KEY'):
        parser.error('OPENAI_API_KEY is needed for this research run.')
    panel = [item for item in json.loads(PANEL.read_text(encoding='utf-8')) if item['id'].startswith(('G', 'B'))]
    invalid = set(args.prompt_ids) - {item['id'] for item in panel}
    if invalid:
        parser.error('Unknown prompt IDs: ' + ', '.join(sorted(invalid)))
    prompts = [item for item in panel if not args.prompt_ids or item['id'] in args.prompt_ids]
    args.output.mkdir(parents=True, exist_ok=True)
    failed = False
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        tasks = [pool.submit(run, item, args.model, args.output) for item in prompts]
        for task in concurrent.futures.as_completed(tasks):
            prompt_id, status = task.result()
            print(prompt_id, status, flush=True)
            if status not in ('completed', 'already saved'):
                failed = True
    return int(failed)


if __name__ == '__main__':
    sys.exit(main())
