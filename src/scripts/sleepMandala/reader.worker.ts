import { parseSleepCSV } from './import';

// Only sleep times, source, counts and an optional birthday leave this worker.
self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  try {
    const text = await file.text();
    self.postMessage(parseSleepCSV(text));
  } catch (error) {
    self.postMessage({ error: error instanceof Error && error.constructor === Error
      ? error.message : 'We couldn’t open this file. Save the CSV on this device and try again.' });
  }
};
