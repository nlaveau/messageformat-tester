import { provideZoneChangeDetection } from '@angular/core';

// Tests run with zone-based change detection, like the app (see main.ts)
export default [provideZoneChangeDetection()];
