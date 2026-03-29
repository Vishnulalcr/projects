// ─────────────────────────────────────────────
// SVG ICON LIBRARY — solid filled, theme-matched
// ─────────────────────────────────────────────
const ICONS = {
  // Node type icons
  location:    `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
  era:         `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>`,
  weather:     `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM10 17l-3.5-3.5 1.41-1.41L10 14.17 15.18 9l1.41 1.42L10 17z"/></svg>`,
  time:        `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7zm1-11h-2v5l4.28 2.54.72-1.21-3-1.79V8z"/></svg>`,
  person:      `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`,
  emotion:     `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  animal:      `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M4.5 11c.83 0 1.5-.67 1.5-1.5v-4C6 4.67 5.33 4 4.5 4S3 4.67 3 5.5v4C3 10.33 3.67 11 4.5 11zm6-1c.83 0 1.5-.67 1.5-1.5v-5C12 2.67 11.33 2 10.5 2S9 2.67 9 3.5v5C9 9.33 9.67 10 10.5 10zm6 0c.83 0 1.5-.67 1.5-1.5v-4c0-.83-.67-1.5-1.5-1.5S15 4.67 15 5.5v4c0 .83.67 1.5 1.5 1.5zm-9.5 3.28C7 14.34 7 15.17 7 16c0 2.76 2.24 5 5 5s5-2.24 5-5c0-.83 0-1.66 0-2.28C17 13.32 16.14 13 15.5 13h-7c-.64 0-1.5.32-1.5.28zm9.5-3.28c.83 0 1.5-.67 1.5-1.5v-2c0-.83-.67-1.5-1.5-1.5S15 7.67 15 8.5v2c0 .83.67 1.5 1.5 1.5z"/></svg>`,
  director:    `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z"/></svg>`,
  genre:       `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M11.5 2C6.81 2 3 5.81 3 10.5S6.81 19 11.5 19h.5v3c4.86-2.34 8-7 8-11.5C20 5.81 16.19 2 11.5 2zm1 14.5h-2v-2h2v2zm0-4h-2c0-3.25 3-3 3-5 0-1.1-.9-2-2-2s-2 .9-2 2h-2c0-2.21 1.79-4 4-4s4 1.79 4 4c0 2.5-3 2.75-3 5z"/></svg>`,
  mood:        `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/></svg>`,
  prop:        `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>`,
  action:      `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>`,
  conflict:    `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/></svg>`,
  backstory:   `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M19 2l-5 4.5v11l5-4.5V2zm-3 3.43L18 4v9.57L16 15V5.43zm-8.5-.93c-1.9 0-3.78.35-5.5 1v16.09c0 .28.22.5.5.5.1 0 .18-.03.26-.07C4.3 21.35 6.05 21 7.5 21c1.95 0 4.05.4 5.5 1.5v-17.1C11.55 4.53 9.45 4.5 7.5 4.5zM7 17.27c-.55-.16-1.11-.27-1.67-.27-.58 0-1.16.11-1.72.27H3.5V6.54c.7-.22 1.43-.34 2.17-.34.72 0 1.43.12 2.11.32l.22.07v10.68zm5 .73c-.43-.27-.92-.42-1.38-.57l-.29-.1V6.64c.6.19 1.24.32 1.88.42V17h-.21z"/></svg>`,
  consequence: `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>`,
  beat:        `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`,
  custom:      `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>`,
  preview:     `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`,
  script:      `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>`,

  // UI icons
  settings:    `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>`,
  play:        `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`,
  panels_left: `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`,
  panels_right:`<svg width="13" height="13" viewBox="0 0 24 24"><path d="M15 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h12v14zm6-14v14c0 1.1-.9 2-2 2v-18c1.1 0 2 .9 2 2z"/></svg>`,
  eye:         `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`,
  star:        `<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`,
  clear:       `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`,
  refresh:     `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>`,
  download:    `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>`,
  shuffle:     `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>`,
  fork:        `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M17 3c-1.66 0-3 1.34-3 3 0 1.3.84 2.4 2 2.83V10h-3c-1.1 0-2 .9-2 2v1.17C9.84 13.6 9 14.7 9 16c0 1.66 1.34 3 3 3s3-1.34 3-3c0-1.3-.84-2.4-2-2.83V12h3c1.1 0 2-.9 2-2V8.83c1.16-.43 2-1.53 2-2.83 0-1.66-1.34-3-3-3zM12 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zM17 7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/></svg>`,
  copy:        `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>`,
  edit:        `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>`,
  delete:      `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`,
  save_beat:   `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/></svg>`,
  command:     `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M6.5 2C4.57 2 3 3.57 3 5.5S4.57 9 6.5 9H9V6.5C9 4.57 7.43 3 5.5 3L6.5 2zM15 2l1 1c-1.93 0-3.5 1.57-3.5 3.5V9h2.5C17.43 9 19 7.43 19 5.5S17.43 2 15.5 2H15zM9 15H6.5C4.57 15 3 16.57 3 18.5S4.57 22 6.5 22 10 20.43 10 18.5V16h-.5L9 15zm5 3.5V15h-2.5v3.5c0 1.93 1.57 3.5 3.5 3.5s3.5-1.57 3.5-3.5S17.43 15 15.5 15H13v.5l1 3zm-3-9h2v6h-2z"/></svg>`,
  build:       `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>`,
  new_story:   `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>`,
  question:    `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/></svg>`,
  close:       `<svg width="11" height="11" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`,
  back:        `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>`,
  replay:      `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>`,
  tour:        `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
  wand:        `<svg width="13" height="13" viewBox="0 0 24 24"><path d="M7.5 5.6L10 7 8.6 4.5 10 2 7.5 3.4 5 2l1.4 2.5L5 7zm12 9.8L17 14l1.4 2.5L17 19l2.5-1.4L22 19l-1.4-2.5L22 14zM22 2l-2.5 1.4L17 2l1.4 2.5L17 7l2.5-1.4L22 7l-1.4-2.5zm-7.63 5.29c-.39-.39-1.02-.39-1.41 0L1.29 18.96c-.39.39-.39 1.02 0 1.41l2.34 2.34c.39.39 1.02.39 1.41 0L16.7 11.05c.39-.39.39-1.02 0-1.41l-2.33-2.35zm-1.03 5.49l-2.12-2.12 2.44-2.44 2.12 2.12-2.44 2.44z"/></svg>`,
};

function ic(name, size) {
  const svg = ICONS[name];
  if (!svg) return '';
  if (size) {
    return svg.replace('width="', `width="${size}"`).replace('height="', `height="${size}"`);
  }
  return svg;
}

// ─────────────────────────────────────────────
// API CONFIG — set key in Settings (never commit real keys)
// ─────────────────────────────────────────────
const API_KEY_DEFAULT = '';
// Anthropic model ids: https://docs.anthropic.com/en/docs/about-claude/models
const MODEL = 'claude-haiku-4-5';
const OPENAI_MODEL = 'gpt-4o-mini';
// https://ai.google.dev/gemini-api/docs/models
const GEMINI_MODEL = 'gemini-2.5-flash';
// https://docs.x.ai/docs/models
const GROK_MODEL = 'grok-2-latest';
// https://docs.mistral.ai/getting-started/models/
const MISTRAL_MODEL = 'mistral-small-latest';

function getApiKey() {
  return localStorage.getItem('se_api_claude') || localStorage.getItem('se_api_key') || API_KEY_DEFAULT;
}

async function callAI(system, user, maxTokens = 600) {
  showProgress();
  try {
    const key = getApiKey();
    if (!key) {
      throw new Error('Add your Claude API key in Settings (or pick another active provider).');
    }
    const headers = {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    };
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers,
      body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] })
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      throw new Error(err?.error?.message || `API error ${r.status}`);
    }
    const d = await r.json();
    return d.content?.[0]?.text || '';
  } finally {
    hideProgress();
  }
}

// ─────────────────────────────────────────────
// NODE DEFINITIONS
// ─────────────────────────────────────────────
const CATS = {
  world:     { label: 'WORLD',     color: '#3b82f6', rgb: '59,130,246',   icon: ic('location') },
  character: { label: 'CHARACTER', color: '#f87171', rgb: '248,113,113',  icon: ic('person') },
  director:  { label: 'DIRECTOR',  color: '#f59e0b', rgb: '245,158,11',   icon: ic('director') },
  scene:     { label: 'SCENE',     color: '#34d399', rgb: '52,211,153',   icon: ic('mood') },
  narrative: { label: 'NARRATIVE', color: '#a78bfa', rgb: '167,139,250',  icon: ic('eye') },
  beat:      { label: 'BEAT',      color: '#f59e0b', rgb: '245,158,11',   icon: ic('beat') },
  custom:    { label: 'CUSTOM',    color: '#e2e8f0', rgb: '226,232,240',  icon: ic('custom') },
};

// Per node-type unique colors — curated palette
const NODE_COLORS = {
  location:    { color: '#38bdf8', rgb: '56,189,248'   }, // sky blue
  era:         { color: '#818cf8', rgb: '129,140,248'  }, // indigo
  weather:     { color: '#7dd3fc', rgb: '125,211,252'  }, // light blue
  time:        { color: '#c084fc', rgb: '192,132,252'  }, // violet
  person:      { color: '#f87171', rgb: '248,113,113'  }, // red
  emotion:     { color: '#fb7185', rgb: '251,113,133'  }, // rose
  animal:      { color: '#fdba74', rgb: '253,186,116'  }, // orange
  director:    { color: '#fbbf24', rgb: '251,191,36'   }, // amber
  genre:       { color: '#34d399', rgb: '52,211,153'   }, // emerald
  mood:        { color: '#2dd4bf', rgb: '45,212,191'   }, // teal
  prop:        { color: '#86efac', rgb: '134,239,172'  }, // light green
  action:      { color: '#4ade80', rgb: '74,222,128'   }, // green
  conflict:    { color: '#f43f5e', rgb: '244,63,94'    }, // crimson
  backstory:   { color: '#e879f9', rgb: '232,121,249'  }, // fuchsia
  consequence: { color: '#a78bfa', rgb: '167,139,250'  }, // purple
  beat:        { color: '#f59e0b', rgb: '245,158,11'   }, // gold
  custom:      { color: '#e2e8f0', rgb: '226,232,240'  }, // will be overridden per instance
  preview:     { color: '#a78bfa', rgb: '167,139,250'  }, // purple
  script:      { color: '#a78bfa', rgb: '167,139,250'  }, // purple
};

// Auto-assign unique colors to custom nodes from a rotating palette
const CUSTOM_PALETTE = [
  { color: '#60a5fa', rgb: '96,165,250'   },
  { color: '#f472b6', rgb: '244,114,182'  },
  { color: '#a3e635', rgb: '163,230,53'   },
  { color: '#fb923c', rgb: '251,146,60'   },
  { color: '#22d3ee', rgb: '34,211,238'   },
  { color: '#c4b5fd', rgb: '196,181,253'  },
  { color: '#fde68a', rgb: '253,230,138'  },
  { color: '#6ee7b7', rgb: '110,231,183'  },
];
let customColorIdx = 0;
function nextCustomColor() {
  const c = CUSTOM_PALETTE[customColorIdx % CUSTOM_PALETTE.length];
  customColorIdx++;
  return c;
}

const NODE_DEFS = [
  // WORLD
  { type:'location', cat:'world', icon:ic('location'), label:'Location', fields:[
    {k:'name',l:'Place',t:'input',p:'Mumbai, 1993'},
    {k:'realm',l:'Realm',t:'tags',o:['Land','Water','Air','Space','Underground','Digital','Fictional']},
    {k:'geography',l:'Geography',t:'select',o:['Urban','Rural','Coastal','Desert','Forest','Arctic','Mountain','Island','Dystopian','Alien']},
    {k:'desc',l:'Description',t:'textarea',p:'Describe the feeling of this place...'},
  ]},
  { type:'era', cat:'world', icon:ic('era'), label:'Era', fields:[
    {k:'year',l:'Year',t:'input',p:'1993'},
    {k:'period',l:'Period',t:'select',o:['Ancient','Medieval','Colonial','Industrial','Modern','Contemporary','Near-Future','Far-Future','Post-Apocalyptic','Alternate History']},
  ]},
  { type:'weather', cat:'world', icon:ic('weather'), label:'Weather', fields:[
    {k:'cond',l:'Condition',t:'tags',o:['Monsoon','Snow','Heat','Fog','Storm','Clear','Overcast','Wind']},
    {k:'intensity',l:'Intensity',t:'tags',o:['Gentle','Moderate','Severe','Apocalyptic']},
  ]},
  { type:'time', cat:'world', icon:ic('time'), label:'Time of Day', fields:[
    {k:'tod',l:'Time',t:'tags',o:['Dawn','Morning','Noon','Afternoon','Dusk','Evening','Night','Midnight']},
  ]},

  // CHARACTER
  { type:'person', cat:'character', icon:ic('person'), label:'Character', fields:[
    {k:'name',l:'Name',t:'input',p:'Character name'},
    {k:'age',l:'Age',t:'input',p:'35'},
    {k:'archetype',l:'Archetype',t:'tags',o:['Hero','Shadow','Mentor','Trickster','Guardian','Herald','Shapeshifter','Ally']},
    {k:'psychology',l:'Core Psychology',t:'textarea',p:"Deepest wound? Greatest desire? What would they never admit?"},
    {k:'speech',l:'Speech Style',t:'tags',o:['Verbose','Minimal','Poetic','Blunt','Evasive','Formal','Crude']},
    {k:'state',l:'Current State',t:'tags',o:['Grieving','Desperate','Calm','Manic','Resigned','Hopeful','Broken','Dangerous']},
    {k:'backstory',l:'Backstory',t:'textarea',p:'Family, childhood, defining events...'},
  ]},
  { type:'emotion', cat:'character', icon:ic('emotion'), label:'Emotion', fields:[
    {k:'primary',l:'Emotion',t:'tags',o:['Fear','Grief','Rage','Love','Shame','Joy','Despair','Hope','Guilt','Longing']},
    {k:'intensity',l:'Intensity',t:'tags',o:['Suppressed','Simmering','Overwhelmed','Explosive']},
  ]},
  { type:'animal', cat:'character', icon:ic('animal'), label:'Animal', fields:[
    {k:'species',l:'Species',t:'input',p:'Dog, crow, horse...'},
    {k:'role',l:'Role',t:'tags',o:['Companion','Symbol','Threat','Observer','Catalyst']},
  ]},

  // DIRECTOR
  { type:'director', cat:'director', icon:ic('director'), label:'Director', fields:[
    {k:'intent',l:'Plot Intent / Direction',t:'textarea',p:'What is the driving force of this story? What must happen? What feeling must the audience leave with?'},
    {k:'tone',l:'Tone',t:'tags',o:['Tragic','Hopeful','Ironic','Dark','Poetic','Raw','Lyrical','Absurdist']},
    {k:'influence',l:'Film Reference',t:'input',p:'e.g. Tarkovsky, Parasite, Blade Runner'},
  ]},

  // SCENE
  { type:'genre', cat:'scene', icon:ic('genre'), label:'Genre', fields:[
    {k:'primary',l:'Genre',t:'tags',o:['Drama','Thriller','Horror','Romance','Sci-Fi','Fantasy','Crime','War','Western','Mystery']},
    {k:'tone',l:'Tone',t:'tags',o:['Dark','Hopeful','Tragic','Ironic','Absurdist','Poetic','Raw']},
  ]},
  { type:'mood', cat:'scene', icon:ic('mood'), label:'Mood', fields:[
    {k:'mood',l:'Mood',t:'tags',o:['Tense','Melancholic','Euphoric','Dread','Nostalgic','Romantic','Isolated','Chaotic']},
    {k:'palette',l:'Visual Palette',t:'input',p:'e.g. muted reds, fluorescent haze'},
  ]},
  { type:'prop', cat:'scene', icon:ic('prop'), label:'Props', fields:[
    {k:'items',l:'Props & Symbols',t:'textarea',p:'List props and their symbolic weight...'},
  ]},
  { type:'action', cat:'scene', icon:ic('action'), label:'Action / Event', fields:[
    {k:'event',l:'What Happens',t:'textarea',p:'Describe the inciting action...'},
    {k:'stakes',l:'Stakes',t:'tags',o:['Life/Death','Love','Power','Identity','Freedom','Truth','Belonging']},
  ]},

  // NARRATIVE
  { type:'conflict', cat:'narrative', icon:ic('conflict'), label:'Conflict', fields:[
    {k:'type',l:'Type',t:'tags',o:['Man vs Man','Man vs Self','Man vs Society','Man vs Nature','Man vs Fate','Man vs Machine']},
    {k:'desc',l:'Describe',t:'textarea',p:'What is the central tension?'},
  ]},
  { type:'backstory', cat:'narrative', icon:ic('backstory'), label:'Backstory', fields:[
    {k:'event',l:'Past Event',t:'textarea',p:'What happened before that haunts this scene?'},
    {k:'who',l:'Who Knows',t:'tags',o:['All Characters','One Character','Audience Only','No One Yet']},
  ]},
  { type:'consequence', cat:'narrative', icon:ic('consequence'), label:'Consequence', fields:[
    {k:'what',l:'What Changes',t:'textarea',p:'How does the world shift after this?'},
  ]},

  // BEAT
  { type:'beat', cat:'beat', icon:ic('beat'), label:'Story Beat', fields:[
    {k:'content',l:'Scene Content',t:'textarea',p:'The generated or written beat content...'},
    {k:'act',l:'Act',t:'tags',o:['Act I','Act II','Act III']},
    {k:'emotion',l:'Emotional Shift',t:'input',p:'e.g. hope → despair'},
  ]},

  // CUSTOM
  { type:'custom', cat:'custom', icon:ic('custom'), label:'Custom', fields:[] },

  // OUTPUT NODES
  { type:'preview', cat:'beat', icon:ic('preview'), label:'Story Preview', fields:[
    {k:'format',   l:'Format',         t:'tags', o:['Movie','Short Film','Play','Instagram Reel','Podcast','Novel','TV Episode']},
    {k:'audience', l:'Target Audience',t:'tags', o:['Children','Teen','Adult','General']},
    {k:'duration', l:'Duration',       t:'tags', o:['30 sec','1 min','5 min','15 min','Feature']},
    {k:'tone',     l:'Tone',           t:'tags', o:['Serious','Comedic','Thriller','Romance','Horror','Documentary']},
    {k:'dialogue', l:'Dialogue Style', t:'tags', o:['Formal','Casual','Period-accurate','Minimal dialogue']},
    {k:'content',  l:'Preview',        t:'textarea', p:'Hit generate to create a preview synopsis...'},
  ]},
  { type:'script', cat:'beat', icon:ic('script'), label:'Script', fields:[
    {k:'format',   l:'Format',         t:'tags', o:['Movie','Short Film','Play','Instagram Reel','Podcast','Novel','TV Episode']},
    {k:'audience', l:'Target Audience',t:'tags', o:['Children','Teen','Adult','General']},
    {k:'duration', l:'Duration',       t:'tags', o:['30 sec','1 min','5 min','15 min','Feature']},
    {k:'tone',     l:'Tone',           t:'tags', o:['Serious','Comedic','Thriller','Romance','Horror','Documentary']},
    {k:'dialogue', l:'Dialogue Style', t:'tags', o:['Formal','Casual','Period-accurate','Minimal dialogue']},
    {k:'content',  l:'Script',         t:'textarea', p:'Hit generate to create the full scene script...'},
  ]},
];

// ─────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────
const S = {
  nodes: {},
  wires: [],
  selected: null,
  selectedNodes: [],
  ctxTarget: null,
  pan: { x: 80, y: 60 },
  scale: 1,
  nodeCount: 0,
  leftVisible: false,
  rightVisible: false,
  dockOpen: false,
  cmdOpen: false,
  shortcutsOpen: false,
  genTab: 'script',
  mouseX: 0,
  mouseY: 0,
  groups: {},
};

// ── Undo/Redo ──
const history = [];
let historyIndex = -1;
let historyPaused = false;

function snapshotState() {
  if (historyPaused) return;
  const snap = JSON.stringify({
    nodes: S.nodes,
    wires: S.wires,
    groups: S.groups,
    nodeCount: S.nodeCount,
  });
  // Drop any future states
  history.splice(historyIndex + 1);
  history.push(snap);
  if (history.length > 80) history.shift();
  else historyIndex++;
}

function restoreSnapshot(snap) {
  historyPaused = true;
  // Clear canvas DOM
  document.querySelectorAll('.node-card, .group-node').forEach(e => e.remove());
  const state = JSON.parse(snap);
  S.wires = state.wires;
  S.nodeCount = state.nodeCount;
  S.nodes = {};
  S.groups = {};
  S.selected = null; S.selectedNodes = [];
  // Restore nodes
  Object.values(state.nodes).forEach(n => {
    createNode(n.type, n.cat, n.x, n.y, n.data);
  });
  // Restore groups
  Object.values(state.groups || {}).forEach(g => {
    // Recreate group box
    const el = document.createElement('div');
    el.className = 'group-node'; el.id = g.id;
    el.style.left=g.x+'px'; el.style.top=g.y+'px';
    el.style.width=g.w+'px'; el.style.height=g.h+'px';
    const label = document.createElement('div');
    label.className = 'group-label'; label.contentEditable='true';
    label.textContent = g.name;
    label.onpointerdown = e => e.stopPropagation();
    label.addEventListener('keydown', e => { if(e.key==='Delete'||e.key==='Backspace') e.stopPropagation(); });
    el.appendChild(label);
    const portIn = document.createElement('div');
    portIn.className='group-port in'; portIn.dataset.id=g.id; portIn.dataset.dir='in';
    portIn.onpointerdown = e => startWire(e, g.id);
    const portOut = document.createElement('div');
    portOut.className='group-port out'; portOut.dataset.id=g.id; portOut.dataset.dir='out';
    portOut.onpointerdown = e => startWire(e, g.id);
    el.appendChild(portIn); el.appendChild(portOut);
    el.addEventListener('click', e => {
      if(e.target===label||e.target.classList.contains('group-port')) return;
      document.querySelectorAll('.group-node').forEach(g=>g.classList.remove('selected'));
      el.classList.add('selected'); selectedGroup=g.id;
    });
    makeDraggableGroup(el, g.id);
    g.nodeIds.forEach(id => { const nel=document.getElementById(id); if(nel) nel.dataset.inGroup=g.id; });
    document.getElementById('canvas').insertBefore(el, document.getElementById('canvas').firstChild);
    S.groups[g.id] = g;
  });
  redrawWires();
  historyPaused = false;
}

function undo() {
  if (historyIndex <= 0) { notify('Nothing to undo'); return; }
  historyIndex--;
  restoreSnapshot(history[historyIndex]);
  notify('Undo');
}

function redo() {
  if (historyIndex >= history.length - 1) { notify('Nothing to redo'); return; }
  historyIndex++;
  restoreSnapshot(history[historyIndex]);
  notify('Redo');
}

const GRID = 24;
let tabSearchOpen = false;
let tabSearchX = 0, tabSearchY = 0;
let tsFocused = 0;
const recentNodes = []; // stores {type, cat} most recently used

function snap(v) { return Math.round(v / GRID) * GRID; }

// ─────────────────────────────────────────────
// LIVING BACKGROUND
// ─────────────────────────────────────────────
(function initBg() {
  const cvs = document.getElementById('bg-canvas');
  const ctx = cvs.getContext('2d');
  let t = 0;

  function resize() { cvs.width = window.innerWidth; cvs.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  function draw() {
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    t += 0.003;

    // Slow moving ambient gradients — barely visible, just colour temperature
    const g1 = ctx.createRadialGradient(
      cvs.width * (0.2 + 0.1 * Math.sin(t)),
      cvs.height * (0.3 + 0.1 * Math.cos(t * 0.7)),
      0,
      cvs.width * 0.3, cvs.height * 0.3, cvs.width * 0.6
    );
    g1.addColorStop(0, 'rgba(59,130,246,0.012)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, cvs.width, cvs.height);

    const g2 = ctx.createRadialGradient(
      cvs.width * (0.8 + 0.08 * Math.cos(t * 1.1)),
      cvs.height * (0.6 + 0.1 * Math.sin(t * 0.9)),
      0,
      cvs.width * 0.7, cvs.height * 0.6, cvs.width * 0.5
    );
    g2.addColorStop(0, 'rgba(167,139,250,0.008)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, cvs.width, cvs.height);

    requestAnimationFrame(draw);
  }
  draw();
})();

// ─────────────────────────────────────────────
// DOT GRID — velocity-reactive dots + soft mouse gradient
// ─────────────────────────────────────────────
(function initGrid() {
  const cvs = document.getElementById('grid-canvas');
  const ctx = cvs.getContext('2d');

  let prevMx = 0, prevMy = 0, velX = 0, velY = 0, smoothVel = 0, decayVel = 0;

  function resize() {
    const w = document.getElementById('canvas-wrapper');
    cvs.width = w.offsetWidth;
    cvs.height = w.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function draw() {
    ctx.clearRect(0, 0, cvs.width, cvs.height);

    const wrapper = document.getElementById('canvas-wrapper');
    const rect = wrapper.getBoundingClientRect();
    const mx = S.mouseX - rect.left;
    const my = S.mouseY - rect.top;

    // Velocity — fast attack, very slow decay for lingering dot glow
    velX = mx - prevMx; velY = my - prevMy;
    const vel = Math.sqrt(velX*velX + velY*velY);
    smoothVel += (Math.min(vel, 40) - smoothVel) * 0.12; // fast attack
    // decayVel: rises instantly with smoothVel, decays over ~3s
    if (smoothVel > decayVel) {
      decayVel = smoothVel; // snap up immediately
    } else {
      decayVel += (0 - decayVel) * 0.008; // very slow decay ~3s
    }
    prevMx = mx; prevMy = my;

    const offX = S.pan.x % (GRID * S.scale);
    const offY = S.pan.y % (GRID * S.scale);
    const step = GRID * S.scale;

    // ── Grid lines — sharp 1px white, subtle but clear ──
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = offX - step; x < cvs.width + step; x += step) {
      ctx.moveTo(Math.round(x) + 0.5, 0);
      ctx.lineTo(Math.round(x) + 0.5, cvs.height);
    }
    for (let y = offY - step; y < cvs.height + step; y += step) {
      ctx.moveTo(0, Math.round(y) + 0.5);
      ctx.lineTo(cvs.width, Math.round(y) + 0.5);
    }
    ctx.stroke();

    // ── Dot grid — Gaussian falloff (no hard circle); peak near pointer unchanged, soft far field ──
    const influenceR = 200 + decayVel * 2.5;
    const sigma = influenceR * 0.48;
    const sigma2 = 2 * sigma * sigma;
    const BRIGHTNESS_MUL = 1.1;
    const DRAG_DOT_R_EXTRA = 1;
    const velBreath = decayVel * 0.003;
    for (let x = offX - step; x < cvs.width + step; x += step) {
      for (let y = offY - step; y < cvs.height + step; y += step) {
        const dx = x - mx, dy = y - my;
        const dist2 = dx * dx + dy * dy;
        const gauss = Math.exp(-dist2 / sigma2);
        let alpha = Math.min(1, (0.07 + gauss * 0.088) * BRIGHTNESS_MUL);
        let r = Math.max(0.3, 0.6 + gauss * (0.5 + velBreath) + gauss * DRAG_DOT_R_EXTRA);
        let fill = `rgba(255,255,255,${alpha})`;
        let glowRadius = 0, glowColor = '';



        if (r > 0.1 && alpha > 0.01) {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = fill;
          ctx.fill();

          if (glowRadius > 0) {
            ctx.beginPath();
            ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
            ctx.fillStyle = glowColor;
            ctx.fill();
          }
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

window.addEventListener('pointermove', e => { S.mouseX = e.clientX; S.mouseY = e.clientY; });

// ─────────────────────────────────────────────
// BUILD NODE LIBRARY
// ─────────────────────────────────────────────
function buildLib() {
  const lib = document.getElementById('node-lib');
  const groups = {};
  NODE_DEFS.forEach(d => { if (!groups[d.cat]) groups[d.cat] = []; groups[d.cat].push(d); });

  Object.entries(groups).forEach(([cat, nodes]) => {
    const c = CATS[cat];
    const sec = document.createElement('div');
    sec.className = 'lib-section';
    sec.innerHTML = `
      <div class="lib-section-header">
        <div class="lib-dot" style="background:${c.color}"></div>
        <span>${c.label}</span>
      </div>
      <div class="lib-items">
        ${nodes.map(n => {
          const typeC = NODE_COLORS[n.type] || { color: c.color, rgb: c.rgb };
          return `
          <div class="lib-item" draggable="true"
            data-type="${n.type}" data-cat="${n.cat}"
            ondragstart="onDragStart(event)"
            onclick="if(window.innerWidth < 768) { addNodeCenter('${n.type}','${n.cat}'); collapsePanel('left'); }"
            ondblclick="addNodeCenter('${n.type}','${n.cat}')">
            <div class="lib-icon" style="color:${typeC.color}">${n.icon}</div>
            <span>${n.label}</span>
          </div>`;
        }).join('')}
      </div>`;
    lib.appendChild(sec);
  });

  const wrapper = document.getElementById('canvas-wrapper');
  wrapper.addEventListener('dragover', e => e.preventDefault());
  wrapper.addEventListener('drop', onDrop);
}

function filterLib(q) {
  document.querySelectorAll('.lib-item').forEach(el => {
    const match = el.textContent.toLowerCase().includes(q.toLowerCase());
    el.style.display = match ? '' : 'none';
  });
}

// ─────────────────────────────────────────────
// CANVAS PAN / ZOOM
// ─────────────────────────────────────────────
function initCanvas() {
  const w = document.getElementById('canvas-wrapper');
  let panning = false, sx, sy, sox, soy;
  let dragSelecting = false, dsx, dsy, dcx, dcy; // ds = start, dc = current

  // Create selection rect once
  const selRect = document.createElement('div');
  selRect.id = 'sel-rect';
  selRect.style.cssText = 'position:fixed;border:1.5px solid rgba(245,158,11,0.7);background:rgba(245,158,11,0.06);pointer-events:none;z-index:9999;border-radius:2px;display:none;';
  document.body.appendChild(selRect);

  function updateSelRect() {
    const x = Math.min(dsx, dcx), y = Math.min(dsy, dcy);
    const rw = Math.abs(dcx - dsx), rh = Math.abs(dcy - dsy);
    selRect.style.left   = x  + 'px';
    selRect.style.top    = y  + 'px';
    selRect.style.width  = rw + 'px';
    selRect.style.height = rh + 'px';
  }

  let activePointers = {};
  let initialPinchDist = 0, initialScale = 1, initialPinchCenter = {x:0, y:0};
  let pinchStartPan = {x:0, y:0};

  w.addEventListener('pointerdown', e => {
    const onCanvas = e.target === w || e.target.id === 'canvas' ||
                     e.target.id === 'wire-svg' || e.target.id === 'grid-canvas';
    if (!onCanvas) return;
    
    activePointers[e.pointerId] = e;
    
    const keys = Object.keys(activePointers);
    if (keys.length === 2) {
      panning = false; dragSelecting = false;
      w.style.cursor = '';
      const p1 = activePointers[keys[0]], p2 = activePointers[keys[1]];
      initialPinchDist = Math.hypot(p2.clientX - p1.clientX, p2.clientY - p1.clientY);
      initialScale = S.scale;
      initialPinchCenter = { x: (p1.clientX + p2.clientX) / 2, y: (p1.clientY + p2.clientY) / 2 };
      pinchStartPan = { x: S.pan.x, y: S.pan.y };
      return;
    }
    
    if (keys.length === 1) {
      if (e.shiftKey) {
        dragSelecting = true;
        dsx = dcx = e.clientX; dsy = dcy = e.clientY;
        selRect.style.display = 'block';
        selRect.style.width = '0'; selRect.style.height = '0';
        selRect.style.left = dsx + 'px'; selRect.style.top = dsy + 'px';
        e.preventDefault(); e.stopPropagation();
      } else {
        panning = true;
        sx = e.clientX; sy = e.clientY;
        sox = S.pan.x; soy = S.pan.y;
        w.style.cursor = 'grabbing';
        deselectAll(); S.selectedNodes = [];
      }
      w.setPointerCapture(e.pointerId);
    }
  });

  window.addEventListener('pointermove', e => {
    if (activePointers[e.pointerId]) activePointers[e.pointerId] = e;
    
    const keys = Object.keys(activePointers);
    if (keys.length === 2) {
      const p1 = activePointers[keys[0]], p2 = activePointers[keys[1]];
      const dist = Math.hypot(p2.clientX - p1.clientX, p2.clientY - p1.clientY);
      const zoomDelta = dist / initialPinchDist;
      
      const minScale = getMinScale();
      const newScale = Math.max(minScale, Math.min(2.5, initialScale * zoomDelta));
      if (newScale === S.scale && zoomDelta === 1) return;
      
      const currentCenter = { x: (p1.clientX + p2.clientX) / 2, y: (p1.clientY + p2.clientY) / 2 };
      const dx = currentCenter.x - initialPinchCenter.x;
      const dy = currentCenter.y - initialPinchCenter.y;
      
      const rect = w.getBoundingClientRect();
      const mx = initialPinchCenter.x - rect.left;
      const my = initialPinchCenter.y - rect.top;
      
      S.pan.x = pinchStartPan.x + dx + (mx - pinchStartPan.x) * (1 - newScale / initialScale);
      S.pan.y = pinchStartPan.y + dy + (my - pinchStartPan.y) * (1 - newScale / initialScale);
      S.scale = newScale;
      
      applyTransform();
      document.getElementById('zoom-display').textContent = Math.round(S.scale * 100) + '%';
      return;
    }
    
    if (panning && keys.length === 1) {
      S.pan.x = sox + (e.clientX - sx);
      S.pan.y = soy + (e.clientY - sy);
      applyTransform();
    }
    if (dragSelecting && keys.length === 1) {
      dcx = e.clientX; dcy = e.clientY;
      updateSelRect();
    }
  });

  function handlePointerUp(e) {
    if (activePointers[e.pointerId]) delete activePointers[e.pointerId];
    
    const keys = Object.keys(activePointers);
    if (keys.length === 1) {
      const id = keys[0];
      sx = activePointers[id].clientX; sy = activePointers[id].clientY;
      sox = S.pan.x; soy = S.pan.y;
      if (!dragSelecting) { panning = true; w.style.cursor = 'grabbing'; }
    } else if (keys.length === 0) {
      if (panning) { panning = false; w.style.cursor = ''; }
      if (dragSelecting) {
        dragSelecting = false;
        selRect.style.display = 'none';
        const rx1 = Math.min(dsx, dcx), ry1 = Math.min(dsy, dcy);
        const rx2 = Math.max(dsx, dcx), ry2 = Math.max(dsy, dcy);
        const rw = rx2 - rx1, rh = ry2 - ry1;
        if (rw > 6 && rh > 6) {
          S.selectedNodes = [];
          document.querySelectorAll('.node-card').forEach(el => el.classList.remove('selected'));
          Object.values(S.nodes).forEach(n => {
            const el = document.getElementById(n.id);
            if (!el) return;
            const r = el.getBoundingClientRect();
            if (r.right > rx1 && r.left < rx2 && r.bottom > ry1 && r.top < ry2) {
              S.selectedNodes.push(n.id); el.classList.add('selected');
            }
          });
          const cnt = S.selectedNodes.length;
          if (cnt > 0) notify(`${cnt} card${cnt > 1 ? 's' : ''} selected — Ctrl+G to group`);
        }
      }
    }
  }
  
  window.addEventListener('pointerup', handlePointerUp);
  window.addEventListener('pointercancel', handlePointerUp);

  w.addEventListener('wheel', e => {
    // Let textareas and output bodies scroll natively if hovering over a node
    if (e.target.closest('.node-card')) {
      return;
    }

    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.06 : 0.06;
    const minScale = getMinScale();
    const newScale = Math.max(minScale, Math.min(2.5, S.scale + delta));
    if (newScale === S.scale) return;

    // Point under mouse in canvas space before scaling
    const rect = w.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    // Adjust pan so the canvas point under the mouse stays fixed
    S.pan.x = mx - (mx - S.pan.x) * (newScale / S.scale);
    S.pan.y = my - (my - S.pan.y) * (newScale / S.scale);
    S.scale = newScale;

    applyTransform();
    document.getElementById('zoom-display').textContent = Math.round(S.scale * 100) + '%';
  }, { passive: false });
}

/** Bounding box of all node cards + group frames in canvas coordinates. */
function getCanvasContentBounds() {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let any = false;
  Object.values(S.nodes).forEach(n => {
    const el = document.getElementById(n.id);
    const w = el ? el.offsetWidth : 200;
    const h = el ? el.offsetHeight : 120;
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + w);
    maxY = Math.max(maxY, n.y + h);
    any = true;
  });
  Object.values(S.groups || {}).forEach(g => {
    minX = Math.min(minX, g.x);
    minY = Math.min(minY, g.y);
    maxX = Math.max(maxX, g.x + g.w);
    maxY = Math.max(maxY, g.y + g.h);
    any = true;
  });
  if (!any) return null;
  return { minX, minY, maxX, maxY };
}

/** Lowest scale (max zoom-out) allowed before the grid looks overly dense; eases down with more items. */
function getZoomOutGridFloor() {
  const n =
    Object.keys(S.nodes).length + Object.keys(S.groups || {}).length;
  if (n <= 0) return 0.36;
  return Math.max(0.13, Math.min(0.34, 0.34 - Math.log10(n + 1) * 0.078));
}

// Dynamic minimum scale — never zoom out past a sane grid floor unless content needs it smaller
function getMinScale() {
  const wrapper = document.getElementById('canvas-wrapper');
  if (!wrapper) return 0.36;
  const vw = wrapper.offsetWidth;
  const vh = wrapper.offsetHeight;
  const gridFloor = getZoomOutGridFloor();

  const bounds = getCanvasContentBounds();
  if (!bounds) return gridFloor;

  const contentW = bounds.maxX - bounds.minX;
  const contentH = bounds.maxY - bounds.minY;
  if (contentW <= 0 || contentH <= 0) return gridFloor;

  const padding = 0.82;
  const scaleX = (vw * padding) / contentW;
  const scaleY = (vh * padding) / contentH;
  const fitScale = Math.min(scaleX, scaleY);
  const capped = Math.min(1, fitScale);
  if (capped < gridFloor) return capped;
  return Math.max(gridFloor, capped);
}

function applyTransform() {
  document.getElementById('canvas').style.transform = `translate(${S.pan.x}px,${S.pan.y}px) scale(${S.scale})`;
  redrawWires();
  // FTUX step 0 — detect first pan/zoom
  if (window._ftuxPanZoomWatcher && !window._ftuxPanZoomFired && typeof ftuxStep !== 'undefined' && ftuxStep === 0) {
    window._ftuxPanZoomFired = true;
    window._ftuxPanZoomWatcher = false;
    setTimeout(() => showFTUXStep(1), 600);
  }
}

// ─────────────────────────────────────────────
// NODE CREATION
// ─────────────────────────────────────────────
function onDragStart(e) {
  e.dataTransfer.setData('type', e.currentTarget.dataset.type);
  e.dataTransfer.setData('cat', e.currentTarget.dataset.cat);
}

function onDrop(e) {
  e.preventDefault();
  const type = e.dataTransfer.getData('type');
  const cat = e.dataTransfer.getData('cat');
  if (!type) return;
  const cr = document.getElementById('canvas').getBoundingClientRect();
  const x = snap((e.clientX - cr.left) / S.scale);
  const y = snap((e.clientY - cr.top) / S.scale);
  createNode(type, cat, x, y);
}

function addNodeCenter(type, cat) {
  const w = document.getElementById('canvas-wrapper');
  const x = snap((w.offsetWidth / 2 - S.pan.x) / S.scale - 90);
  const y = snap((w.offsetHeight / 2 - S.pan.y) / S.scale - 60);
  createNode(type, cat, x + Math.round(Math.random()*4)*GRID - 2*GRID, y + Math.round(Math.random()*4)*GRID);
}

function createNode(type, cat, x, y, data = {}) {
  const id = 'n' + (++S.nodeCount);
  const def = NODE_DEFS.find(d => d.type === type);
  if (!def) return;
  const catC = CATS[cat] || CATS.custom;
  const typeC = type === 'custom'
    ? nextCustomColor()
    : (NODE_COLORS[type] || { color: catC.color, rgb: catC.rgb });
  const isBeat = cat === 'beat';

  const el = document.createElement('div');
  const isOutputNode = type === 'preview' || type === 'script';
  el.className = 'node-card' + (isOutputNode ? ' output-node' : '');
  el.id = id;
  el.dataset.cat = cat;
  el.dataset.type = type;
  el.style.left = x + 'px';
  el.style.top  = y + 'px';
  el.style.setProperty('--glow', typeC.color);
  el.style.setProperty('--glow-rgb', typeC.rgb);

  const name = data.name || (type === 'director' ? 'Director' : def.label);
  const desc = data._desc || '';

  if (isOutputNode) {
    const genLabel = type === 'preview'
      ? `<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg></span>GENERATE PREVIEW`
      : `<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>GENERATE SCRIPT`;
    const genFn = type === 'preview' ? `generatePreviewNode('${id}')` : `generateScriptNode('${id}')`;
    const storedContent = data.content || '';
    const fmt = data.format || ''; const dur = data.duration || ''; const tone = data.tone || '';
    const configHints = [fmt, dur, tone].filter(Boolean).join(' · ');
    el.innerHTML = `
      <div class="node-top-bar" style="background:${typeC.color}"></div>
      <div class="node-head">
        <div class="node-head-icon" style="color:${typeC.color}">${def.icon}</div>
        <div class="node-head-info"><div class="node-name" id="name_${id}">${name}</div></div>
        <div class="node-cat-badge" style="background:rgba(${typeC.rgb},0.12);color:${typeC.color}">${type.toUpperCase()}</div>
      </div>
      <div id="outputcfg_${id}" style="padding:4px 14px 6px;font-size:9px;letter-spacing:0.08em;color:rgba(255,255,255,0.35);min-height:16px;display:flex;align-items:center;gap:4px;">${configHints || `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="opacity:0.4"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg> double-click to configure`}</div>
      <div class="node-output-body" id="output_${id}" onpointerdown="event.stopPropagation()">
        ${storedContent ? storedContent : `<span class="node-output-empty">Hit the button below to generate...</span>`}
      </div>
      <button class="node-output-gen-btn" onclick="${genFn}" onpointerdown="event.stopPropagation()">${genLabel}</button>
      <div class="node-port in"  data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
      <div class="node-port out" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
    `;
    makeDraggable(el);
    el.addEventListener('click', e => {
      if (e.target.classList.contains('node-port') || e.target.classList.contains('node-output-body')) return;
      selectNode(id);
    });
    el.addEventListener('dblclick', e => {
      if (e.target.classList.contains('node-port')) return;
      e.stopPropagation();
      openNodePanel(id);
    });
    const canvas = document.getElementById('canvas');
    canvas.appendChild(el);
    S.nodes[id] = { id, type, cat, x, y, def, data: { ...data, content: storedContent }, typeC };
    S.nodes[id].def = def;
    redrawWires();
    updateActDots();
    ftuxNotify('node', id);
    snapshotState();
    return id;
  }

  // Sample tag pills from first tag field
  const tagField = def.fields.find(f => f.t === 'tags');
  const activeTags = tagField ? (data[tagField.k] || '').split(',').filter(Boolean).slice(0,3) : [];

  el.innerHTML = `
    <div class="node-top-bar" style="background:${typeC.color}"></div>
    ${isBeat ? `<div class="beat-number" id="beatnum_${id}">BEAT —</div>` : ''}
    <div class="node-head">
      <div class="node-head-icon" style="color:${typeC.color}">${def.icon}</div>
      <div class="node-head-info">
        <div class="node-name" id="name_${id}">${name}</div>
      </div>
      <div class="node-cat-badge" style="background:rgba(${typeC.rgb},0.12);color:${typeC.color}">${type.toUpperCase()}</div>
    </div>
    <div class="node-desc-wrap">
      <textarea class="node-desc-ta" id="desc_${id}"
        placeholder="Describe this ${def.label.toLowerCase()}..."
        oninput="onNodeDescInput('${id}',this)"
        onfocus="onNodeDescFocus('${id}')"
        onblur="onNodeDescBlur('${id}')"
        onkeydown="if(event.key==='Tab'){event.preventDefault()}"
      >${desc}</textarea>
      <div class="node-desc-gradient" id="descgrad_${id}" style="--g-rgb:${typeC.rgb}"></div>
    </div>
    <div class="node-tag-pills" id="pills_${id}">
      ${activeTags.map(t => `<span class="node-pill" style="border-color:rgba(${typeC.rgb},0.25);color:${typeC.color}">${t}</span>`).join('')}
    </div>
    <div class="node-port in" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
    <div class="node-port out" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
  `;

  makeDraggable(el);

  el.addEventListener('click', e => {
    if (e.target.classList.contains('node-port')) return;
    if (e.shiftKey) {
      if (!S.selectedNodes.includes(id)) {
        S.selectedNodes.push(id);
        el.classList.add('selected');
        notify(`${S.selectedNodes.length} cards selected — Ctrl+G to group`);
      } else {
        S.selectedNodes = S.selectedNodes.filter(x => x !== id);
        el.classList.remove('selected');
      }
    } else {
      S.selectedNodes = [];
      selectNode(id);
    }
  });

  el.addEventListener('dblclick', e => {
    if (e.target.classList.contains('node-port') || e.target.classList.contains('node-desc-ta')) return;
    e.stopPropagation();
    openNodePanel(id);
    // FTUX hook — stopPropagation blocks document listener so notify here directly
    if (window._ftuxDblClickWatcher) {
      const cb = window._ftuxDblClickWatcher;
      window._ftuxDblClickWatcher = null;
      cb();
    }
  });

  el.addEventListener('contextmenu', e => {
    e.preventDefault();
    S.ctxTarget = id;
    showCtx(e.clientX, e.clientY);
  });

  document.getElementById('canvas').appendChild(el);

  S.nodes[id] = { id, type, cat, def, typeC,
    data: { name, _desc: desc, ...data },
    x, y
  };

  notify(`${def.label} added`);
  ftuxNotify('node', id);
  snapshotState();
  return id;
}

function onNodeDescInput(id, ta) {
  const node = S.nodes[id];
  if (!node) return;
  // Auto-resize up to 150 words shown
  const words = ta.value.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 150) {
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px';
  }
  node.data._desc = ta.value;
  // Pulse gradient
  const grad = document.getElementById('descgrad_' + id);
  if (grad) {
    grad.classList.remove('active');
    void grad.offsetWidth; // reflow
    grad.classList.add('active');
  }
  // Update tag pills from first tag field
  updateNodePills(id);
}

function onNodeDescFocus(id) {
  const grad = document.getElementById('descgrad_' + id);
  if (grad) grad.style.opacity = '0.5';
  document.getElementById(id)?.classList.add('editing');
}

function onNodeDescBlur(id) {
  const grad = document.getElementById('descgrad_' + id);
  if (grad) { grad.classList.remove('active'); grad.style.opacity = '0'; }
  document.getElementById(id)?.classList.remove('editing');
  snapshotState(); // snapshot when user stops typing
}

function updateOutputNodeConfig(id) {
  const node = S.nodes[id];
  if (!node || (node.type !== 'preview' && node.type !== 'script')) return;
  const el = document.getElementById(`outputcfg_${id}`);
  if (!el) return;
  const fmt = node.data?.format || '';
  const dur = node.data?.duration || '';
  const tone = node.data?.tone || '';
  const hints = [fmt, dur, tone].filter(Boolean).join(' · ');
  el.innerHTML = hints || '<span style="display:inline-flex;align-items:center;gap:3px;opacity:0.4"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg> double-click to configure</span>';
}

function updateNodePills(id) {
  const node = S.nodes[id];
  if (!node) return;
  const tagField = node.def.fields.find(f => f.t === 'tags');
  const pills = document.getElementById('pills_' + id);
  if (!pills || !tagField) return;
  const active = (node.data[tagField.k] || '').split(',').filter(Boolean).slice(0,3);
  const { color, rgb } = node.typeC;
  pills.innerHTML = active.map(t =>
    `<span class="node-pill" style="border-color:rgba(${rgb},0.25);color:${color}">${t}</span>`
  ).join('');
}

// Open left panel with node-specific config on double-click
let nodePanelTimer = null;
// Open RIGHT panel with node-specific config on double-click
// Right panel stays open until dblclick on canvas or right edge strip
let rightPanelLocked = false;

function openNodePanel(id) {
  const node = S.nodes[id];
  if (!node) return;
  selectNode(id);
  rightPanelLocked = true;
  openRightPanel();
  renderRightNodeConfig(id);
}

function updateGridClass() {
  // Panels are fixed overlays — canvas never moves unless pinned
  // Pinned is handled separately via pinned-left/right/both classes
}

function openRightPanel() {
  const panel = document.getElementById('right-panel');
  S.rightVisible = true;
  panel.classList.add('open');
  updateGridClass();
  ftuxNotify('rightPanel');
}

function closeRightPanel() {
  rightPanelLocked = false;
  collapsePanel('right');
}

function renderRightNodeConfig(id) {
  const node = S.nodes[id];
  if (!node) return;
  const { color, rgb } = node.typeC;
  const cfg = document.getElementById('tab-config');

  // Switch to config tab
  document.querySelectorAll('.panel-tab').forEach((t,i) => t.classList.toggle('active', i===0));
  document.querySelectorAll('.panel-body').forEach(b => b.classList.remove('active'));
  cfg.classList.add('active');

  // ── Header with icon + editable name ──
  let html = `
  <div class="cfg-node-header">
    <div class="cfg-node-icon-wrap" style="color:${color}">
      ${node.def.icon}
    </div>
    <div class="cfg-node-meta">
      <input class="cfg-name-input" value="${node.data.name || ''}"
        placeholder="${node.def.label}"
        oninput="updateField('${id}','name',this.value);document.getElementById('name_${id}').textContent=this.value||'${node.def.label}'">
      <div class="cfg-node-subtitle" style="color:rgba(${rgb},0.55)">${node.def.label.toUpperCase()} · ${(node.cat).toUpperCase()}</div>
    </div>
  </div>`;

  // ── Custom node fields ──
  if (node.type === 'custom') {
    html += `<div class="cfg-section" style="--cfg-accent:${color};--cfg-accent-rgb:${rgb}">`;
    html += renderCustomNodeFields(id, node);
    html += `</div>`;
  } else {
    // ── Standard fields ──
    node.def.fields.forEach(f => {
      if (f.k === 'name') return;
      const val = node.data[f.k] || '';
      html += `<div class="cfg-section" style="--cfg-accent:${color};--cfg-accent-rgb:${rgb}">
        <div class="cfg-label">${f.l}</div>`;

      if (f.t === 'input') {
        html += `<input class="cfg-input" value="${val}" placeholder="${f.p||''}"
          oninput="updateField('${id}','${f.k}',this.value)">`;
      } else if (f.t === 'textarea') {
        html += `<textarea class="cfg-textarea" placeholder="${f.p||''}"
          oninput="updateField('${id}','${f.k}',this.value)">${val}</textarea>`;
      } else if (f.t === 'select') {
        html += `<select class="cfg-input" onchange="updateField('${id}','${f.k}',this.value)">
          <option value="">— select —</option>
          ${f.o.map(o=>`<option ${val===o?'selected':''}>${o}</option>`).join('')}
        </select>`;
      } else if (f.t === 'tags') {
        const active = val.split(',').filter(Boolean);
        const custom = active.filter(a => !f.o.includes(a));
        html += `<div class="cfg-tags" id="tags_${id}_${f.k}">
          ${f.o.map(o=>`<span class="cfg-tag ${active.includes(o)?'active':''}"
            onclick="toggleTag('${id}','${f.k}','${o}',this);updateNodePills('${id}')">${o}</span>`).join('')}
          ${custom.map(t=>`<span class="cfg-tag active"
            onclick="toggleTag('${id}','${f.k}','${t}',this);updateNodePills('${id}')">${t} ×</span>`).join('')}
        </div>
        <div class="cfg-tag-input-row">
          <input class="cfg-tag-input" placeholder="Add custom..." id="ci_${id}_${f.k}"
            onkeydown="if(event.key==='Enter'){addCustomTag('${id}','${f.k}',this);updateNodePills('${id}')}">
          <button class="cfg-add-btn" onclick="addCustomTag('${id}','${f.k}',document.getElementById('ci_${id}_${f.k}'));updateNodePills('${id}')">+</button>
        </div>`;
      }
      html += `</div>`;
    });
  }

  // ── Notes always at bottom ──
  const notes = node.data._notes || '';
  html += `<div class="cfg-notes-section">
    <div class="cfg-label">NOTES</div>
    <textarea class="cfg-textarea" style="min-height:72px;border-color:rgba(255,255,255,0.06)"
      placeholder="Extra notes fed into story generation..."
      oninput="updateField('${id}','_notes',this.value)">${notes}</textarea>
  </div>`;

  // Append an explicit delete button for iPad/Mobile users who don't have a Del key
  html += `
  <div style="margin-top:24px;border-top:1px solid rgba(255,255,255,0.06);padding-top:16px;">
    <button style="width:100%;padding:10px;background:rgba(239,68,68,0.1);color:#ef4444;border:1px solid rgba(239,68,68,0.2);border-radius:4px;cursor:pointer;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0.5px;transition:all 0.2s;"
      onmouseover="this.style.background='rgba(239,68,68,0.2)'" onmouseout="this.style.background='rgba(239,68,68,0.1)'"
      onclick="deleteNode('${id}'); closeRightPanel(); snapshotState();">DELETE NODE</button>
  </div>`;

  cfg.innerHTML = html;
}

function renderCustomNodeFields(id, node) {
  const fields = node.data._customFields || [];
  let html = '';
  fields.forEach((f, i) => {
    html += `<div style="margin-bottom:11px;position:relative">
      <div class="cfg-label" style="display:flex;align-items:center;justify-content:space-between">
        <span>${f.label}</span>
        <span style="cursor:pointer;color:var(--text-muted);font-size:10px;display:inline-flex;align-items:center" onclick="removeCustomField('${id}',${i})"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></span>
      </div>`;
    if (f.type === 'text') {
      html += `<input class="cfg-input" value="${f.value||''}" placeholder="Value..."
        oninput="updateCustomField('${id}',${i},this.value)">`;
    } else if (f.type === 'textarea') {
      html += `<textarea class="cfg-textarea" placeholder="Value..."
        oninput="updateCustomField('${id}',${i},this.value)">${f.value||''}</textarea>`;
    } else if (f.type === 'tags') {
      const active = (f.value||'').split(',').filter(Boolean);
      html += `<div class="cfg-tags" id="ctags_${id}_${i}">
        ${active.map(t=>`<span class="cfg-tag active" onclick="removeCustomTag('${id}',${i},'${t}',this)">${t} ×</span>`).join('')}
      </div>
      <div class="cfg-tag-input-row">
        <input class="cfg-tag-input" placeholder="Add tag..." id="cti_${id}_${i}"
          onkeydown="if(event.key==='Enter')addCustomFieldTag('${id}',${i},this)">
        <button class="cfg-add-btn" onclick="addCustomFieldTag('${id}',${i},document.getElementById('cti_${id}_${i}'))">+</button>
      </div>`;
    }
    html += `</div>`;
  });

  // Add field buttons
  html += `<div style="display:flex;gap:5px;margin-top:8px">
    <button class="cfg-add-btn" style="flex:1;padding:5px" onclick="addCustomField('${id}','text')">+ Text</button>
    <button class="cfg-add-btn" style="flex:1;padding:5px" onclick="addCustomField('${id}','textarea')">+ Area</button>
    <button class="cfg-add-btn" style="flex:1;padding:5px" onclick="addCustomField('${id}','tags')">+ Tags</button>
  </div>`;
  return html;
}

function addCustomField(id, type) {
  const node = S.nodes[id];
  if (!node) return;
  if (!node.data._customFields) node.data._customFields = [];
  const label = prompt('Field label:') || 'Field';
  node.data._customFields.push({ label, type, value: '' });
  renderRightNodeConfig(id);
}

function updateCustomField(id, idx, val) {
  const node = S.nodes[id];
  if (!node?.data._customFields) return;
  node.data._customFields[idx].value = val;
}

function removeCustomField(id, idx) {
  const node = S.nodes[id];
  if (!node?.data._customFields) return;
  node.data._customFields.splice(idx, 1);
  renderRightNodeConfig(id);
}

function addCustomFieldTag(id, idx, input) {
  const v = input.value.trim();
  if (!v) return;
  const node = S.nodes[id];
  if (!node?.data._customFields) return;
  const f = node.data._customFields[idx];
  const tags = (f.value||'').split(',').filter(Boolean);
  if (!tags.includes(v)) { tags.push(v); f.value = tags.join(','); }
  input.value = '';
  renderRightNodeConfig(id);
}

function removeCustomTag(id, idx, tag, el) {
  const node = S.nodes[id];
  if (!node?.data._customFields) return;
  const f = node.data._customFields[idx];
  f.value = (f.value||'').split(',').filter(t => t !== tag).join(',');
  el.remove();
}

function renderNodePanelConfig(id) {
  const node = S.nodes[id];
  if (!node) return;
  const { color, rgb } = node.typeC;
  const lib = document.getElementById('node-lib');
  const header = document.querySelector('#left-panel .panel-header span');
  if (header) header.textContent = node.def.label.toUpperCase() + ' — CONFIG';

  // Replace node-lib content with this node's fields
  let html = `<div style="padding:12px 14px">
    <div style="font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:${color};margin-bottom:14px;display:flex;align-items:center;gap:8px">
      <span>${node.def.icon}</span>${node.data.name || node.def.label}
    </div>`;

  // Name field
  html += `<div style="margin-bottom:11px">
    <div class="cfg-label">NAME</div>
    <input class="cfg-input" value="${node.data.name || ''}" placeholder="${node.def.label}"
      oninput="updateField('${id}','name',this.value);document.getElementById('name_${id}').textContent=this.value||'${node.def.label}'">
  </div>`;

  node.def.fields.forEach(f => {
    const val = node.data[f.k] || '';
    html += `<div style="margin-bottom:11px"><div class="cfg-label">${f.l}</div>`;
    if (f.t === 'input') {
      html += `<input class="cfg-input" value="${val}" placeholder="${f.p||''}" oninput="updateField('${id}','${f.k}',this.value)">`;
    } else if (f.t === 'textarea') {
      html += `<textarea class="cfg-textarea" placeholder="${f.p||''}" oninput="updateField('${id}','${f.k}',this.value)">${val}</textarea>`;
    } else if (f.t === 'select') {
      html += `<select class="cfg-input" onchange="updateField('${id}','${f.k}',this.value)">
        <option value="">— select —</option>
        ${f.o.map(o=>`<option ${val===o?'selected':''}>${o}</option>`).join('')}
      </select>`;
    } else if (f.t === 'tags') {
      const active = val.split(',').filter(Boolean);
      const custom = active.filter(a => !f.o.includes(a));
      html += `<div class="cfg-tags" id="tags_${id}_${f.k}">
        ${f.o.map(o=>`<span class="cfg-tag ${active.includes(o)?'active':''}" onclick="toggleTag('${id}','${f.k}','${o}',this);updateNodePills('${id}')">${o}</span>`).join('')}
        ${custom.map(t=>`<span class="cfg-tag active" onclick="toggleTag('${id}','${f.k}','${t}',this);updateNodePills('${id}')">${t} ×</span>`).join('')}
      </div>
      <div class="cfg-tag-input-row">
        <input class="cfg-tag-input" placeholder="Add custom..." id="ci_${id}_${f.k}"
          onkeydown="if(event.key==='Enter'){addCustomTag('${id}','${f.k}',this);updateNodePills('${id}')}">
        <button class="cfg-add-btn" onclick="addCustomTag('${id}','${f.k}',document.getElementById('ci_${id}_${f.k}'));updateNodePills('${id}')">+</button>
      </div>`;
    }
    html += `</div>`;
  });
  html += `</div>`;

  // Temporarily replace lib content
  lib.innerHTML = html;
  lib.dataset.mode = 'node';
  lib.dataset.nodeId = id;
}

function restoreLibPanel() {
  // Left panel always shows node library — nothing to restore
}

function resetNodePanelTimer() {
  // No-op — right panel handles its own collapse
}

// Panel auto-collapse on mouseleave after 1s
function initPanelAutoCollapse() {
  let leftPinned = false, rightPinned = false;
  let leftLeaveTimer = null, rightLeaveTimer = null;

  const leftPanel  = document.getElementById('left-panel');
  const leftTrigger  = document.getElementById('left-trigger');
  const rightPanel = document.getElementById('right-panel');
  const rightTrigger = document.getElementById('right-trigger');

  // ── LEFT ──
  leftTrigger?.addEventListener('mouseenter', () => {
    clearTimeout(leftLeaveTimer);
    if (!S.leftVisible) { S.leftVisible = true; leftPanel.classList.add('open'); updateGridClass(); }
  });
  leftTrigger?.addEventListener('click', e => {
    if (e.detail > 1) return;
    if (leftPinned) { leftPinned = false; leftTrigger.classList.remove('panel-pinned'); collapsePanel('left'); }
    else { leftPinned = true; leftTrigger.classList.add('panel-pinned'); S.leftVisible = true; leftPanel.classList.add('open'); }
    const app=document.getElementById('app');app.classList.toggle('pinned-left',leftPinned);app.classList.toggle('pinned-right',rightPinned);app.classList.toggle('pinned-both',leftPinned&&rightPinned);
  });
  leftTrigger?.addEventListener('dblclick', () => {
    leftPinned = !leftPinned;
    leftTrigger.classList.toggle('panel-pinned', leftPinned);
    if (leftPinned) { S.leftVisible = true; leftPanel.classList.add('open'); updateGridClass(); }
    else collapsePanel('left');
  });
  leftPanel?.addEventListener('mouseenter', () => clearTimeout(leftLeaveTimer));
  leftPanel?.addEventListener('mouseleave', () => {
    if (leftPinned) return;
    if (document.getElementById('ftux-tooltip')?.classList.contains('active')) return;
    leftLeaveTimer = setTimeout(() => collapsePanel('left'), 1000);
  });

  // ── RIGHT ──
  rightTrigger?.addEventListener('mouseenter', () => {
    clearTimeout(rightLeaveTimer);
    if (!S.rightVisible) openRightPanel();
  });
  rightTrigger?.addEventListener('click', e => {
    if (e.detail > 1) return;
    if (rightPinned) { rightPinned = false; rightPanelLocked = false; rightTrigger.classList.remove('panel-pinned'); collapsePanel('right'); }
    else { rightPinned = true; rightPanelLocked = false; rightTrigger.classList.add('panel-pinned'); openRightPanel(); }
    const app=document.getElementById('app');app.classList.toggle('pinned-left',leftPinned);app.classList.toggle('pinned-right',rightPinned);app.classList.toggle('pinned-both',leftPinned&&rightPinned);
  });
  rightTrigger?.addEventListener('dblclick', () => {
    rightPinned = !rightPinned; rightPanelLocked = false;
    rightTrigger.classList.toggle('panel-pinned', rightPinned);
    if (rightPinned) openRightPanel(); else collapsePanel('right');
  });
  rightPanel?.addEventListener('mouseenter', () => clearTimeout(rightLeaveTimer));
  rightPanel?.addEventListener('mouseleave', () => {
    if (rightPinned || rightPanelLocked) return;
    if (document.getElementById('ftux-tooltip')?.classList.contains('active')) return;
    rightLeaveTimer = setTimeout(() => collapsePanel('right'), 1000);
  });

  // Canvas dblclick → dismiss locked right panel if not pinned
  document.getElementById('canvas-wrapper')?.addEventListener('dblclick', e => {
    const onCanvas = ['canvas-wrapper','canvas','grid-canvas','wire-svg'].includes(e.target.id);
    if (onCanvas && rightPanelLocked && !rightPinned) closeRightPanel();
  });
}

function showPanel(side) {
  if (side === 'left'  && !S.leftVisible)  togglePanel('left');
  if (side === 'right' && !S.rightVisible) togglePanel('right');
}

function collapsePanel(side) {
  const panel = document.getElementById(side + '-panel');
  if (side === 'left') S.leftVisible = false;
  else S.rightVisible = false;
  panel?.classList.remove('open');
  updateGridClass();
}

// ─────────────────────────────────────────────
// DRAG & SNAP
// ─────────────────────────────────────────────
function makeDraggable(el) {
  let dragging = false, sx, sy, ox, oy;
  let pendingGroupAccept = null;

  el.addEventListener('pointerdown', e => {
    if (e.target.classList.contains('node-port') || e.target.closest('.node-inline-edit')) return;
    if (navigator.vibrate) navigator.vibrate(10); // Haptic feedback on hold
    dragging = true;
    sx = e.clientX; sy = e.clientY;
    ox = parseInt(el.style.left) || 0;
    oy = parseInt(el.style.top)  || 0;
    el.style.zIndex = 30;
    e.stopPropagation();
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = (e.clientX - sx) / S.scale;
    const dy = (e.clientY - sy) / S.scale;
    const nx = snap(ox + dx), ny = snap(oy + dy);
    el.style.left = nx + 'px';
    el.style.top  = ny + 'px';
    const id = el.id;
    if (S.nodes[id]) { S.nodes[id].x = nx; S.nodes[id].y = ny; }
    redrawWires();

    // Check if hovering over a group — show accept glow
    const nw = el.offsetWidth, nh = el.offsetHeight;
    pendingGroupAccept = checkGroupAccept(id, nx, ny, nw, nh);
  });

  el.addEventListener('pointerup', e => {
    if (!dragging) return;
    dragging = false;
    el.style.zIndex = '';
    el.releasePointerCapture(e.pointerId);

    // If released over a group — suck it in
    if (pendingGroupAccept) {
      document.querySelectorAll('.group-node.accepting').forEach(g => g.classList.remove('accepting'));
      // Pass current node canvas position as drop point
      const n = S.nodes[el.id];
      addNodeToGroup(el.id, pendingGroupAccept, n?.x, n?.y);
      if (navigator.vibrate) navigator.vibrate(20); // click in
      pendingGroupAccept = null;
    } else {
      document.querySelectorAll('.group-node.accepting').forEach(g => g.classList.remove('accepting'));
      snapshotState(); // snapshot after move
    }
  });
}

// ─────────────────────────────────────────────
// SELECTION & INLINE EDIT
// ─────────────────────────────────────────────
function selectNode(id) {
  deselectAll();
  S.selected = id;
  S.selectedNodes = [];
  document.getElementById(id)?.classList.add('selected', 'editing');
  // Always blur whatever is focused so Delete key works immediately
  if (document.activeElement && document.activeElement !== document.body) {
    document.activeElement.blur();
  }
  if (S.rightVisible) renderRightNodeConfig(id);
}

function deselectAll() {
  document.querySelectorAll('.node-card').forEach(n => n.classList.remove('selected'));
  // Keep editing glow only on editing nodes
  S.selected = null;
}

function openInlineEdit(id) {
  document.querySelectorAll('.node-inline-edit').forEach(e => e.classList.remove('visible'));
  document.getElementById('edit_' + id)?.classList.add('visible');
  document.getElementById('ename_' + id)?.focus();
  selectNode(id);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.node-inline-edit').forEach(el => el.classList.remove('visible'));
    closeCmd();
    closeGenModal();
    closeTabSearch();
    if (S.dockOpen) toggleDock();
    document.getElementById('shortcut-guide').classList.remove('visible');
    S.shortcutsOpen = false;
  }
  // Only block shortcuts if user is typing in a panel input (seed, search, API key fields)
  const ae = document.activeElement;
  const isTyping = ae && ae !== document.body &&
    (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.contentEditable === 'true') &&
    (ae.closest('#left-panel') || ae.closest('#right-panel') || ae.closest('#prompt-dock') || ae.closest('#command-bar') || ae.closest('#tab-search'));
  if (isTyping) return;

  if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey) && !e.shiftKey) { e.preventDefault(); undo(); return; }
  if ((e.key === 'y' || e.key === 'Y') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); redo(); return; }
  if ((e.key === 'f' || e.key === 'F') && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    fitAllNodes();
    return;
  }

  if (e.code === 'Space') { e.preventDefault(); toggleCmd(); }
  if (e.key === 'Tab') { e.preventDefault(); if (tabSearchOpen) closeTabSearch(); else openTabSearch(S.mouseX, S.mouseY); }
  if (e.key === '[') togglePanel('left');
  if (e.key === ']') togglePanel('right');
  if (e.key === '\\') toggleBothPanels();
  if (e.key === 'd' || e.key === 'D') toggleDock();
  if (e.key === 'g' || e.key === 'G') { if (e.ctrlKey || e.metaKey) { e.preventDefault(); groupSelectedNodes(); } else openGenModal(); }

  // Copy — single node
  if ((e.key === 'c' || e.key === 'C') && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    if (S.selected) copyNode(S.selected);
  }

  // Paste
  if ((e.key === 'v' || e.key === 'V') && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    pasteNode();
  }

  // Delete — wire, single node, multi-selected nodes, or group
  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (selectedWire) return; // handled by wire keydown listener
    // Delete multi-selected nodes
    if (S.selectedNodes?.length) {
      [...S.selectedNodes].forEach(id => deleteNode(id));
      S.selectedNodes = [];
      return;
    }
    // Delete selected group AND its member nodes
    if (selectedGroup && S.groups?.[selectedGroup]) {
      const g = S.groups[selectedGroup];
      // Remove member nodes without triggering individual snapshots
      if (g.nodeIds) [...g.nodeIds].forEach(id => {
        document.getElementById(id)?.remove();
        S.wires = S.wires.filter(w => w.a !== id && w.b !== id);
        delete S.nodes[id];
        // Clean up from other groups too
        Object.values(S.groups).forEach(og => {
          if (og.id !== selectedGroup) og.nodeIds = og.nodeIds.filter(nid => nid !== id);
        });
      });
      // Remove group wires
      S.wires = S.wires.filter(w => w.a !== selectedGroup && w.b !== selectedGroup);
      // Remove group DOM + state
      document.getElementById(selectedGroup)?.remove();
      delete S.groups[selectedGroup];
      const prev = selectedGroup;
      selectedGroup = null;
      S.selected = null;
      redrawWires();
      snapshotState();
      notify('Group deleted');
      return;
    }
    // Delete single selected node
    if (S.selected) { deleteNode(S.selected); snapshotState(); }
  }
});

// ─────────────────────────────────────────────
// PANELS
// ─────────────────────────────────────────────
function togglePanel(side) {
  const panel = document.getElementById(side + '-panel');
  const trigger = document.getElementById(side + '-trigger');
  if (side === 'left') {
    S.leftVisible = !S.leftVisible;
    panel.classList.toggle('open', S.leftVisible);
    if (trigger) trigger.classList.toggle('hidden', S.leftVisible);
  } else {
    S.rightVisible = !S.rightVisible;
    panel.classList.toggle('open', S.rightVisible);
    if (trigger) trigger.classList.toggle('hidden', S.rightVisible);
  }
  setTimeout(redrawWires, 300);
}

function toggleBothPanels() {
  const allOpen = S.leftVisible && S.rightVisible;
  S.leftVisible = !allOpen;
  S.rightVisible = !allOpen;
  document.getElementById('left-panel').classList.toggle('open', S.leftVisible);
  document.getElementById('right-panel').classList.toggle('open', S.rightVisible);
  const lt = document.getElementById('left-trigger');
  const rt = document.getElementById('right-trigger');
  if (lt) lt.classList.toggle('hidden', S.leftVisible);
  if (rt) rt.classList.toggle('hidden', S.rightVisible);
  setTimeout(redrawWires, 300);
}

function switchTab(name, _el) {
  document.querySelectorAll('.panel-tab').forEach((t,i) => {
    const tabs = ['config','script','room'];
    t.classList.toggle('active', tabs[i] === name);
  });
  document.querySelectorAll('.panel-body').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name)?.classList.add('active');
}

// ─────────────────────────────────────────────
// NODE CONFIG PANEL
// ─────────────────────────────────────────────
function renderConfig(id) {
  const node = S.nodes[id];
  if (!node) return;
  const { color, rgb } = node.typeC;
  const cfg = document.getElementById('tab-config');
  const accentRgb = rgb;

  // ── Header ──
  let html = `
  <div class="cfg-node-header">
    <div class="cfg-node-icon-wrap" style="color:${color}">
      ${node.def.icon}
    </div>
    <div class="cfg-node-meta">
      <input class="cfg-name-input" value="${node.data.name || ''}"
        placeholder="${node.def.label}"
        oninput="updateField('${id}','name',this.value);document.getElementById('name_${id}').textContent=this.value||'${node.def.label}'">
      <div class="cfg-node-subtitle" style="color:rgba(${accentRgb},0.55)">${node.def.label.toUpperCase()} · ${(node.cat).toUpperCase()}</div>
    </div>
  </div>`;

  // ── Fields ──
  node.def.fields.forEach(f => {
    if (f.k === 'name') return; // already rendered in header
    const val = node.data[f.k] || '';
    html += `<div class="cfg-section" style="--cfg-accent:${color};--cfg-accent-rgb:${accentRgb}">
      <div class="cfg-label">${f.l}</div>`;

    if (f.t === 'input') {
      html += `<input class="cfg-input" value="${val}" placeholder="${f.p||''}"
        oninput="updateField('${id}','${f.k}',this.value)">`;

    } else if (f.t === 'textarea') {
      html += `<textarea class="cfg-textarea" placeholder="${f.p||''}"
        oninput="updateField('${id}','${f.k}',this.value)">${val}</textarea>`;

    } else if (f.t === 'select') {
      html += `<select class="cfg-input" onchange="updateField('${id}','${f.k}',this.value)">
        <option value="">— select —</option>
        ${f.o.map(o=>`<option ${val===o?'selected':''}>${o}</option>`).join('')}
      </select>`;

    } else if (f.t === 'tags') {
      const active = val.split(',').filter(Boolean);
      const custom = active.filter(a => !f.o.includes(a));
      html += `<div class="cfg-tags" id="tags_${id}_${f.k}">
        ${f.o.map(o=>`<span class="cfg-tag ${active.includes(o)?'active':''}"
          onclick="toggleTag('${id}','${f.k}','${o}',this);updateNodePills('${id}')">${o}</span>`).join('')}
        ${custom.map(t=>`<span class="cfg-tag active"
          onclick="toggleTag('${id}','${f.k}','${t}',this);updateNodePills('${id}')">${t} ×</span>`).join('')}
      </div>
      <div class="cfg-tag-input-row">
        <input class="cfg-tag-input" placeholder="Add custom..." id="ci_${id}_${f.k}"
          onkeydown="if(event.key==='Enter'){addCustomTag('${id}','${f.k}',this);updateNodePills('${id}')}">
        <button class="cfg-add-btn" onclick="addCustomTag('${id}','${f.k}',document.getElementById('ci_${id}_${f.k}'));updateNodePills('${id}')">+</button>
      </div>`;
    }
    html += `</div>`;
  });

  // ── Notes ──
  const notes = node.data._notes || '';
  html += `<div class="cfg-notes-section">
    <div class="cfg-label">NOTES</div>
    <textarea class="cfg-textarea" style="min-height:72px;border-color:rgba(255,255,255,0.06)"
      placeholder="Ideas, references, gut feelings..."
      oninput="updateField('${id}','_notes',this.value)">${notes}</textarea>
  </div>`;

  cfg.innerHTML = html;
}

function updateField(id, key, val) {
  if (!S.nodes[id]) return;
  S.nodes[id].data[key] = val;
  if (key === 'name' && val) {
    const el = document.getElementById('name_' + id);
    if (el) el.textContent = val;
  }
  // Update output node config strip when relevant fields change
  if (['format','duration','tone','audience','dialogue'].includes(key)) {
    updateOutputNodeConfig(id);
  }
  updatePreview(id);
}

function updatePreview(id) {
  const n = S.nodes[id];
  if (!n) return;
  const d = n.data;
  let p = '';
  switch(n.type) {
    case 'location': p = [d.name, d.geography].filter(Boolean).join(' · '); break;
    case 'person':   p = [d.name, d.age?`age ${d.age}`:'', d.state?.split(',')[0]].filter(Boolean).join(' · '); break;
    case 'era':      p = [d.year, d.period].filter(Boolean).join(' · '); break;
    case 'weather':  p = [d.cond?.split(',')[0], d.intensity?.split(',')[0]].filter(Boolean).join(', '); break;
    case 'director': p = (d.intent||'').substring(0,60); break;
    case 'beat':     p = (d.content||'').substring(0,80); break;
    default:         p = Object.values(d).filter(v=>v&&typeof v==='string'&&!v.startsWith('_')).join(' ').substring(0,60);
  }
  const el = document.getElementById('prev_' + id);
  if (el) el.textContent = p;

  // Director node auto-renames
  if (n.type === 'director' && d.intent) {
    const words = d.intent.trim().split(/\s+/).slice(0,3).join(' ');
    const nameEl = document.getElementById('name_' + id);
    if (nameEl) nameEl.textContent = 'Director · ' + words;
  }
}

function toggleTag(id, key, val, el) {
  if (!S.nodes[id]) return;
  let cur = (S.nodes[id].data[key]||'').split(',').filter(Boolean);
  if (cur.includes(val)) { cur = cur.filter(v=>v!==val); el.classList.remove('active'); }
  else { cur.push(val); el.classList.add('active'); }
  S.nodes[id].data[key] = cur.join(',');
  updatePreview(id);
}

function addCustomTag(id, key, input) {
  const v = input.value.trim();
  if (!v) return;
  let cur = (S.nodes[id].data[key]||'').split(',').filter(Boolean);
  if (!cur.includes(v)) {
    cur.push(v);
    S.nodes[id].data[key] = cur.join(',');
    const cont = document.getElementById(`tags_${id}_${key}`);
    if (cont) {
      const s = document.createElement('span');
      s.className = 'cfg-tag active';
      s.textContent = v + ' ×';
      s.onclick = () => toggleTag(id, key, v, s);
      cont.appendChild(s);
    }
  }
  input.value = '';
  updatePreview(id);
}

// ─────────────────────────────────────────────
// WIRES
// ─────────────────────────────────────────────
let wireFrom = null, tempWire = null;
/** Set when tab search opens from releasing a wire on empty canvas; cleared on place or close. */
let wireSearchPending = null; // { fromId, fromPortClass: 'in'|'out' } | null

function wireNodeClassify(nid) {
  if (S.groups?.[nid]) return 'group';
  if (Object.values(S.groups || {}).find(g => g.nodeIds.includes(nid))) return 'internal';
  return 'external';
}

/** Dropping a wire on empty canvas can open tab search + auto-connect only for external/group endpoints (not group-internal routing). */
function canWireSearchOnEmptyDrop(fromId, clientX, clientY) {
  const ft = wireNodeClassify(fromId);
  if (ft === 'internal') return false;

  const el = document.elementFromPoint(clientX, clientY);
  if (!el) return false;
  const wrap = document.getElementById('canvas-wrapper');
  if (!wrap || !wrap.contains(el)) return false;
  if (el.closest('.node-card') || el.closest('.group-node')) return false;
  return true;
}

function startWire(e, id) {
  e.stopPropagation();
  e.preventDefault();
  wireFrom = id;

  function portDir(p) { return p.dataset?.dir || (p.classList.contains('out') ? 'out' : 'in'); }

  const fromType = wireNodeClassify(wireFrom); // 'group' | 'internal' | 'external'
  // Which side of the group port was clicked (only relevant for group ports)
  const wireFromPortClass = e.target.classList.contains('out') ? 'out' : 'in';

  function isValidTarget(p) {
    const toId = p.dataset.id;
    if (toId === wireFrom) return false;
    const toType = wireNodeClassify(toId);
    const toPortDir = portDir(p);

    if (wireFromPortClass === 'out') {
      // ── Dragging FROM OUT (Forward flow) ──
      if (fromType === 'external') {
        if (toType === 'external' || toType === 'group') return toPortDir === 'in';
        return false;
      }
      if (fromType === 'group') {
        // Group OUT can connect to external nodes IN
        if (toType === 'external') return toPortDir === 'in';
        return false;
      }
      if (fromType === 'internal') {
        const myGroup = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(wireFrom));
        if (toType === 'group') return toId === myGroup?.id && toPortDir === 'out'; // internal -> exit group
        if (toType === 'internal') {
          const tg = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(toId));
          return tg?.id === myGroup?.id && toPortDir === 'in'; // internal -> internal
        }
        return false;
      }
    } else {
      // ── Dragging FROM IN (Backward flow or inner group routing) ──
      if (fromType === 'external') {
        if (toType === 'external' || toType === 'group') return toPortDir === 'out';
        return false;
      }
      if (fromType === 'group') {
        // Group IN can receive from external nodes OUT
        if (toType === 'external') return toPortDir === 'out';
        // Group IN can route INTO internal nodes IN
        if (toType === 'internal') {
          const tg = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(toId));
          return tg?.id === wireFrom && toPortDir === 'in'; // enter group -> internal
        }
        return false;
      }
      if (fromType === 'internal') {
        const myGroup = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(wireFrom));
        if (toType === 'group') return toId === myGroup?.id && toPortDir === 'in'; // internal <- enter group
        if (toType === 'internal') {
          const tg = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(toId));
          return tg?.id === myGroup?.id && toPortDir === 'out'; // internal <- internal
        }
        return false;
      }
    }
    return false;
  }

  // Only activate valid target ports
  document.querySelectorAll('.node-port, .group-port').forEach(p => {
    if (isValidTarget(p)) p.classList.add('wiring-active');
  });

  const svg = document.getElementById('wire-svg');
  tempWire = document.createElementNS('http://www.w3.org/2000/svg','path');
  tempWire.setAttribute('class','wire');
  svg.appendChild(tempWire);

  const wrapper = document.getElementById('canvas-wrapper');
  const cr = document.getElementById('canvas').getBoundingClientRect();
  const port = e.target.getBoundingClientRect();
  const sx = (port.left + port.width/2 - cr.left) / S.scale;
  const sy = (port.top + port.height/2 - cr.top) / S.scale;

  const SNAP_DIST = 60;
  let snapTarget = null; // tracks the current snap target

  function getPortColor(port) {
    const pid = port?.dataset?.id;
    if (!pid) return { color: 'rgba(245,158,11,1)', rgb: '245,158,11' };
    const node = S.nodes[pid];
    if (node?.typeC) return { color: node.typeC.color, rgb: node.typeC.rgb };
    const group = S.groups?.[pid];
    if (group) return { color: '#f59e0b', rgb: '245,158,11' };
    return { color: 'rgba(245,158,11,1)', rgb: '245,158,11' };
  }

  function move(me) {
    let ex = (me.clientX - cr.left) / S.scale;
    let ey = (me.clientY - cr.top) / S.scale;

    let nearest = null, nearestDist = SNAP_DIST;
    document.querySelectorAll('.node-port.wiring-active, .group-port.wiring-active').forEach(p => {
      const pr = p.getBoundingClientRect();
      const pcx = pr.left + pr.width/2;
      const pcy = pr.top + pr.height/2;
      const dist = Math.sqrt((me.clientX-pcx)**2 + (me.clientY-pcy)**2);
      if (dist < nearestDist) { nearestDist = dist; nearest = p; }
    });

    snapTarget = nearest; // update closure variable

    // Snap wire endpoint to port position when in snap range
    let toPortClass = null;
    if (nearest) {
      const pr = nearest.getBoundingClientRect();
      ex = (pr.left + pr.width/2 - cr.left) / S.scale;
      ey = (pr.top  + pr.height/2 - cr.top) / S.scale;
      toPortClass = nearest.classList.contains('out') ? 'out' : 'in';
    }

    const cDir1 = wireFromPortClass === 'in' ? -80 : 80;
    const cDir2 = toPortClass ? (toPortClass === 'in' ? -80 : 80) : (wireFromPortClass === 'in' ? 80 : -80);
    tempWire.setAttribute('d', `M${sx},${sy} C${sx+cDir1},${sy} ${ex+cDir2},${ey} ${ex},${ey}`);

    // Clear old snap-target
    document.querySelectorAll('.node-port.snap-target, .group-port.snap-target').forEach(p => {
      if (p !== nearest) p.classList.remove('snap-target');
    });

    if (nearest) {
      // Fully snapped — use target node's color
      const { color, rgb } = getPortColor(nearest);
      nearest.classList.add('snap-target');
      // Override snap-target port glow with node color
      nearest.style.boxShadow = `0 0 0 2px ${color}, 0 0 14px rgba(${rgb},0.9), 0 0 28px rgba(${rgb},0.4)`;
      tempWire.setAttribute('class', 'wire');
      tempWire.setAttribute('style', `stroke:${color};stroke-width:2;filter:drop-shadow(0 0 6px rgba(${rgb},0.8))`);
    } else {
      // Reset any colored snap glow
      document.querySelectorAll('.node-port.snap-target, .group-port.snap-target').forEach(p => p.style.boxShadow = '');

      // Approach glow — target node color fades in as you get closer (within 160px)
      let closestDist = 160, closestPort = null;
      document.querySelectorAll('.node-port.wiring-active, .group-port.wiring-active').forEach(p => {
        const pr = p.getBoundingClientRect();
        const dist = Math.sqrt((me.clientX-(pr.left+pr.width/2))**2 + (me.clientY-(pr.top+pr.height/2))**2);
        if (dist < closestDist) { closestDist = dist; closestPort = p; }
      });
      if (closestPort && closestDist < 160) {
        const { color, rgb } = getPortColor(closestPort);
        const t = Math.max(0, 1 - closestDist / 160);
        const a = (t * 0.9).toFixed(2);
        const w2 = (1 + t * 1.2).toFixed(1);
        const glow = (t * 8).toFixed(0);
        tempWire.setAttribute('style', `stroke:rgba(${rgb},${a});stroke-width:${w2};filter:drop-shadow(0 0 ${glow}px rgba(${rgb},${(t*0.7).toFixed(2)}))`);
        tempWire.setAttribute('class', 'wire');
      } else {
        tempWire.setAttribute('class', 'wire');
        tempWire.removeAttribute('style');
      }
    }
  }

  // Pointer capture ensures iPad touch drag doesn't get interrupted or passed to native scrollers
  e.target.setPointerCapture(e.pointerId);
  e.target.addEventListener('pointermove', move);

  function up(ue) {
    e.target.removeEventListener('pointermove', move);
    e.target.removeEventListener('pointerup', up);
    e.target.removeEventListener('pointercancel', up);
    try { e.target.releasePointerCapture(e.pointerId); } catch(err){}
    
    tempWire?.remove(); tempWire = null;
    document.querySelectorAll('.node-port.wiring-active, .node-port.snap-target, .group-port.wiring-active, .group-port.snap-target')
      .forEach(p => { p.classList.remove('wiring-active', 'snap-target'); p.style.boxShadow = ''; });

    // Snapped port wins. Pointer capture keeps pointerup target on the source port, so ignore ue.target unless it's another node's port.
    let connectTo = snapTarget;
    if (!connectTo && (ue.target.classList?.contains('node-port') || ue.target.classList?.contains('group-port'))) {
      const tid = ue.target.dataset?.id;
      if (tid && tid !== wireFrom) connectTo = ue.target;
    }

    if (connectTo) {
      const toId = connectTo.dataset.id;
      if (toId && toId !== wireFrom) {
        if (navigator.vibrate) navigator.vibrate(25); // Wiring complete haptic
        if (wireFromPortClass === 'in') {
          createWire(toId, wireFrom);
        } else {
          createWire(wireFrom, toId);
        }

        // New glow and shimmer effects
        const el = document.getElementById(toId);
        if (el) {
          const c = getPortColor(connectTo);
          el.style.setProperty('--node-color', `rgba(${c.rgb},0.8)`);
          el.classList.add('node-glow-anim');
          setTimeout(() => el.classList.remove('node-glow-anim'), 900);
        }
        document.querySelectorAll(`.wire[data-wire-a="${toId}"], .wire[data-wire-b="${toId}"]`).forEach(w => {
          w.classList.add('wire-shimmer');
          setTimeout(() => w.classList.remove('wire-shimmer'), 900);
        });
      }
    } else {
      const cx = ue.clientX, cy = ue.clientY;
      const wf = wireFrom, wPort = wireFromPortClass;
      if (canWireSearchOnEmptyDrop(wf, cx, cy)) {
        wireSearchPending = { fromId: wf, fromPortClass: wPort };
        openTabSearch(cx, cy);
        notify('Choose a card — it will connect here');
      } else if (navigator.vibrate) {
        navigator.vibrate([10, 30, 10]); // fail haptic
      }
    }
    snapTarget = null;
    wireFrom = null;
  }

  e.target.addEventListener('pointerup', up);
  e.target.addEventListener('pointercancel', up);
}

function createWire(a, b, silent = false) {
  if (S.wires.find(w => (w.a===a&&w.b===b)||(w.a===b&&w.b===a))) return;
  const na = S.nodes[a], nb = S.nodes[b];
  let chemistry = null;
  if (na?.type==='person' && nb?.type==='person') {
    const types = ['tension','attraction','rivalry','loyalty','history','betrayal'];
    chemistry = types[Math.floor(Math.random() * types.length)];
    if (!silent) notify(`Chemistry: ${chemistry}`);
  }
  S.wires.push({ a, b, chemistry });
  redrawWires();
  if (!silent) notify('Connected');
  document.querySelectorAll('.node-port.wiring-active').forEach(p => p.classList.remove('wiring-active'));
  // Notify wire FTUX before hideFTUXArrow — hideFTUXArrow clears _ftuxWireWatcher and would swallow the callback
  ftuxNotify('wire');
  hideFTUXArrow();
  if (!silent) snapshotState();
}

let selectedWire = null; // { a, b } of selected wire

function redrawWires() {
  const svg = document.getElementById('wire-svg');
  svg.querySelectorAll('.wire,.wire-label,.wire-dot,.wire-hit').forEach(e => e.remove());

  const wrapper = document.getElementById('canvas-wrapper');
  const r = wrapper.getBoundingClientRect();
  const cr = document.getElementById('canvas').getBoundingClientRect();

  // Get port element for either a node or a group
  function classify(id) {
    if (S.groups?.[id]) return 'group';
    if (Object.values(S.groups||{}).find(g=>g.nodeIds.includes(id))) return 'internal';
    return 'external';
  }

  function getSourcePort(wA, wB) {
    const el = document.getElementById(wA);
    if (!el) return null;
    if (S.groups?.[wA]) {
      const bType = classify(wB);
      if (bType === 'internal') return el.querySelector('.group-port.in');  // A sends into group
      return el.querySelector('.group-port.out'); // B sends outside (external or group-to-group)
    }
    return el.querySelector('.node-port.out');
  }

  function getTargetPort(wA, wB) {
    const el = document.getElementById(wB);
    if (!el) return null;
    if (S.groups?.[wB]) {
      const aType = classify(wA);
      if (aType === 'internal') return el.querySelector('.group-port.out'); // last member → B
      return el.querySelector('.group-port.in'); // external/group → A
    }
    return el.querySelector('.node-port.in');
  }

  S.wires.forEach((w, wi) => {
    const ea = document.getElementById(w.a);
    const eb = document.getElementById(w.b);
    if (!ea || !eb) return;

    const pa = getSourcePort(w.a, w.b);
    const pb = getTargetPort(w.a, w.b);
    if (!pa || !pb) return;

    const ra = pa.getBoundingClientRect();
    const rb = pb.getBoundingClientRect();

    const sx = (ra.left + ra.width/2  - cr.left) / S.scale;
    const sy = (ra.top  + ra.height/2 - cr.top) / S.scale;
    const ex = (rb.left + rb.width/2  - cr.left) / S.scale;
    const ey = (rb.top  + rb.height/2 - cr.top) / S.scale;

    const isSelected = selectedWire && selectedWire.a === w.a && selectedWire.b === w.b;
    const d = `M${sx},${sy} C${sx+80},${sy} ${ex-80},${ey} ${ex},${ey}`;

    // Invisible fat hit area for easy clicking
    const hit = document.createElementNS('http://www.w3.org/2000/svg','path');
    hit.setAttribute('class','wire-hit');
    hit.setAttribute('d', d);
    hit.setAttribute('fill','none');
    hit.setAttribute('stroke','transparent');
    hit.setAttribute('stroke-width','16');
    hit.style.cursor = 'pointer';
    hit.style.pointerEvents = 'all';
    hit.addEventListener('click', (e) => { e.stopPropagation(); selectWire(w); });
    svg.appendChild(hit);

    // Visible wire
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('class', 'wire' + (isSelected ? ' selected' : ''));
    path.setAttribute('d', d);
    path.dataset.wireA = w.a;
    path.dataset.wireB = w.b;
    svg.appendChild(path);

    // Midpoint dot — always visible
    // Bezier midpoint at t=0.5
    const mx = 0.125*sx + 0.375*(sx+80) + 0.375*(ex-80) + 0.125*ex;
    const my = 0.125*sy + 0.375*sy      + 0.375*ey       + 0.125*ey;

    const dot = document.createElementNS('http://www.w3.org/2000/svg','circle');
    dot.setAttribute('class', 'wire-dot' + (isSelected ? ' selected' : ''));
    dot.setAttribute('cx', mx);
    dot.setAttribute('cy', my);
    dot.setAttribute('r', isSelected ? 5 : 4);
    dot.dataset.wireA = w.a;
    dot.dataset.wireB = w.b;

    // Click → select/deselect wire
    dot.addEventListener('click', e => { e.stopPropagation(); selectWire(w); });

    // Drag from dot → reroute only after moving 6px (threshold to distinguish from click)
    dot.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.stopPropagation();
      const startX = e.clientX, startY = e.clientY;
      let dragging = false;

      function onMove(me) {
        if (!dragging) {
          const d = Math.sqrt((me.clientX-startX)**2 + (me.clientY-startY)**2);
          if (d < 6) return; // wait for threshold
          dragging = true;
          // Delete wire and start reroute
          S.wires = S.wires.filter(x => !(x.a===w.a && x.b===w.b));
          redrawWires();
          selectedWire = null;
          const srcEl = document.getElementById(w.a);
          const srcPort = srcEl?.querySelector('.node-port.out');
          if (srcPort) {
            srcPort.dispatchEvent(new MouseEvent('pointerdown', { bubbles: false, clientX: me.clientX, clientY: me.clientY }));
          }
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        }
      }
      function onUp() {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    svg.appendChild(dot);

    // Chemistry label
    if (w.chemistry) {
      const fo = document.createElementNS('http://www.w3.org/2000/svg','foreignObject');
      fo.setAttribute('x', mx-30); fo.setAttribute('y', my-20);
      fo.setAttribute('width',60); fo.setAttribute('height',18);
      fo.setAttribute('class','wire-label');
      fo.innerHTML = `<div xmlns="http://www.w3.org/1999/xhtml" style="background:rgba(5,5,5,0.9);border:1px solid rgba(255,255,255,0.08);padding:1px 5px;font-size:8px;color:rgba(255,255,255,0.3);border-radius:2px;letter-spacing:0.08em;white-space:nowrap;text-transform:uppercase">${w.chemistry}</div>`;
      svg.appendChild(fo);
    }
  });
}

function selectWire(w) {
  if (selectedWire && selectedWire.a === w.a && selectedWire.b === w.b) {
    selectedWire = null; // deselect on second click
  } else {
    selectedWire = w;
    notify('Wire selected — press Delete to remove');
  }
  redrawWires();
}

// Deselect wire on canvas click
document.addEventListener('click', e => {
  if (selectedWire && !e.target.closest('.wire-dot') && !e.target.closest('.wire-hit')) {
    selectedWire = null;
    redrawWires();
  }
});

// Delete selected wire with keyboard
document.addEventListener('keydown', e => {
  if ((e.key === 'Delete' || e.key === 'Backspace') && selectedWire) {
    // Don't fire if user is typing in an input
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
    S.wires = S.wires.filter(w => !(w.a === selectedWire.a && w.b === selectedWire.b));
    selectedWire = null;
    redrawWires();
    notify('Wire removed');
  }
});

// ─────────────────────────────────────────────
// SEED SYSTEM
// ─────────────────────────────────────────────
function saveApiKey(val) {
  const k = val.trim();
  if (k && k.startsWith('sk-')) {
    localStorage.setItem('se_api_key', k);
    notify('API key saved');
  } else if (!k) {
    localStorage.removeItem('se_api_key');
  }
}

function clearApiKey() {
  localStorage.removeItem('se_api_key');
  const inp = document.getElementById('api-key-input');
  if (inp) inp.value = '';
  notify('Using default key');
}

// Init API key input from localStorage on load
function initApiKeyInput() {
  const saved = localStorage.getItem('se_api_key');
  const inp = document.getElementById('api-key-input');
  if (inp && saved) inp.value = saved;
}

// ─────────────────────────────────────────────
// BUILD FROM DIRECTOR'S NOTE
// ─────────────────────────────────────────────
async function buildFromDirectorNote() {
  const note = document.getElementById('director-notes')?.value?.trim();
  if (!note) {
    notify('Write a Director\'s Note in the Room tab first');
    // Open right panel to room tab
    openRightPanel();
    setTimeout(() => switchTab('room', null), 300);
    return;
  }

  const btn = document.querySelector('.spine-btn.build-btn');
  if (btn) btn.classList.add('loading');
  notify('Reading your note...');

  const system = `You are a story structure AI. Given a director's note describing a story idea, you will output a JSON array of story cards to place on a canvas.

Each card must have:
- "type": one of: location, era, weather, time, person, emotion, animal, director, genre, mood, prop, action, conflict, backstory, consequence, beat
- "name": a short label (3-5 words max)
- "desc": a vivid 1-2 sentence description
- "fields": an object with relevant field values (use the type's natural fields — e.g. for person: age, archetype, state; for location: geography; for mood: mood, palette)
- "connectTo": array of names of other cards this card should connect to (can be empty)

Rules:
- Create 4 to 8 cards total — enough to tell the story, not too many
- Always include at least one Character (type: person) and one Location
- Make sure connections make narrative sense
- Keep all text simple and vivid
- Output ONLY valid JSON — no markdown, no explanation, no backticks`;

  const user = `Director's note: "${note}"

Output a JSON array of story cards.`;

  try {
    const raw = await callAI(system, user, 1200);
    // Strip any markdown fences just in case
    const clean = raw.replace(/```json|```/g, '').trim();
    const cards = JSON.parse(clean);

    if (!Array.isArray(cards) || !cards.length) throw new Error('No cards');

    // Place cards in a grid layout starting from center
    const wrapper = document.getElementById('canvas-wrapper');
    const vw = wrapper.offsetWidth, vh = wrapper.offsetHeight;
    const cols = Math.ceil(Math.sqrt(cards.length));
    const cardW = 220, cardH = 140, gapX = 280, gapY = 180;
    const startX = snap((vw/2 - S.pan.x)/S.scale - (cols * gapX)/2);
    const startY = snap((vh/2 - S.pan.y)/S.scale - (Math.ceil(cards.length/cols) * gapY)/2);

    const createdIds = {}; // name → id map for wiring

    // Place cards one by one with stagger
    for (let i = 0; i < cards.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 220));
      const c = cards[i];
      const col = i % cols, row = Math.floor(i / cols);
      const x = snap(startX + col * gapX);
      const y = snap(startY + row * gapY);

      const data = { _desc: c.desc || '', ...(c.fields || {}) };
      if (c.name) data.name = c.name;

      const id = createNode(c.type || 'person', c.type || 'person', x, y, data);
      if (id) createdIds[c.name] = id;
    }

    // Wire connections after all cards placed
    await new Promise(r => setTimeout(r, 300));
    cards.forEach(c => {
      if (!c.connectTo?.length) return;
      const fromId = createdIds[c.name];
      if (!fromId) return;
      c.connectTo.forEach(targetName => {
        const toId = createdIds[targetName];
        if (toId && toId !== fromId) createWire(fromId, toId);
      });
    });

    notify(`Built ${cards.length} cards from your note`);
    // Fit view to show all new cards
    setTimeout(() => fitAllNodes(), 400);

  } catch (e) {
    console.error(e);
    notify('Could not parse — try rephrasing your note');
  } finally {
    if (btn) btn.classList.remove('loading');
  }
}

// Fit canvas view to show all nodes + groups (used by Ctrl+F and after large imports)
function fitAllNodes() {
  const bounds = getCanvasContentBounds();
  if (!bounds) {
    notify('No cards on canvas to frame');
    return;
  }
  const wrapper = document.getElementById('canvas-wrapper');
  const vw = wrapper.offsetWidth, vh = wrapper.offsetHeight;
  const { minX, minY, maxX, maxY } = bounds;
  const contentW = maxX - minX;
  const contentH = maxY - minY;
  if (contentW <= 0 || contentH <= 0) return;
  const pad = 80;
  const scaleX = (vw - pad * 2) / contentW;
  const scaleY = (vh - pad * 2) / contentH;
  let newScale = Math.min(scaleX, scaleY);
  newScale = Math.max(0.04, Math.min(2.5, newScale));
  S.scale = newScale;
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  S.pan.x = vw / 2 - cx * newScale;
  S.pan.y = vh / 2 - cy * newScale;
  applyTransform();
  document.getElementById('zoom-display').textContent = Math.round(S.scale * 100) + '%';
}

function shuffleSeed() {
}

function pickChip(el) {
  document.querySelectorAll('.seed-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('seed-ctx').value = el.textContent;
}

function getSeedInstruction() {
  const seed = parseInt(document.getElementById('seed-num')?.value||'42');
  const ctx = (document.getElementById('seed-ctx')?.value||'').trim();
  const tones    = ['understated','raw','poetic','blunt','fragmented','lyrical','clinical','mythic'];
  const pacing   = ['slow burn','immediate','elliptical','relentless','meditative','staccato'];
  const focus    = ['what is said','what is left unsaid','the body language','the environment','the internal thought','the space between people'];
  const angle    = ['the person with the most to lose','the least powerful person','the one who knows something others don\'t','the one who is pretending'];
  const t = tones[seed % tones.length];
  const p = pacing[(seed*3) % pacing.length];
  const f = focus[(seed*7) % focus.length];
  const a = angle[(seed*13) % angle.length];
  let s = `SEED ${seed}:\n- Tone: ${t}\n- Pacing: ${p}\n- Focus: ${f}\n- POV: ${a}\n`;
  if (ctx) s += `- Creative context (MOST IMPORTANT — shape everything around this): "${ctx}"\n`;
  s += `\nNodes are fixed facts. The seed is how you interpret them. Do not ignore any node.`;
  return s;
}

function getSeedLabel() {
  const n = document.getElementById('seed-num')?.value||'42';
  const c = (document.getElementById('seed-ctx')?.value||'').trim();
  return c ? `seed ${n} · ${c}` : `seed ${n}`;
}

// ─────────────────────────────────────────────
// GRAPH SUMMARY
// ─────────────────────────────────────────────
function buildSummary() {
  const nodes = Object.values(S.nodes);
  if (!nodes.length) return null;
  const dirNotes = document.getElementById('director-notes')?.value || '';

  const nodeLabel = (id) => {
    const n = S.nodes[id];
    if (!n) return id;
    return n.data.name || n.def.label;
  };

  // Build a field label lookup from NODE_DEFS
  const fieldLabels = {};
  NODE_DEFS.forEach(def => {
    def.fields?.forEach(f => { fieldLabels[def.type + ':' + f.k] = f.l; });
  });

  let s = nodes.map(n => {
    const d = n.data;
    const def = n.def;
    const lines = [];

    lines.push(`── ${def.icon} ${def.label.toUpperCase()}${d.name ? ': ' + d.name : ''} ──`);

    // Description (the main text box)
    if (d._desc) lines.push(`  Description: ${d._desc}`);

    // All defined fields for this node type
    def.fields?.forEach(f => {
      if (f.k === 'name') return; // already in header
      const val = d[f.k];
      if (!val) return;
      const label = f.l || f.k;
      if (f.t === 'tags') {
        const tags = val.split(',').filter(Boolean);
        if (tags.length) lines.push(`  ${label}: ${tags.join(', ')}`);
      } else {
        lines.push(`  ${label}: ${val}`);
      }
    });

    // Extra fields not in the def (like desc, desc2, etc.)
    Object.entries(d).forEach(([k, v]) => {
      if (!v) return;
      if (['name','_desc','_notes','_customFields'].includes(k)) return;
      // Skip if already handled by def.fields
      if (def.fields?.some(f => f.k === k)) return;
      lines.push(`  ${fieldLabels[n.type+':'+k] || k}: ${v}`);
    });

    // Notes
    if (d._notes) lines.push(`  Writer Notes: ${d._notes}`);

    // Custom fields
    if (d._customFields?.length) {
      d._customFields.forEach(f => {
        if (f.value) lines.push(`  ${f.label}: ${f.value}`);
      });
    }

    return lines.join('\n');
  }).join('\n\n');

  // Groups — organisational containers, listed for AI context
  if (S.groups && Object.keys(S.groups).length) {
    s += '\n\n── GROUPS ──';
    Object.values(S.groups).forEach(g => {
      const memberNames = g.nodeIds.map(id => nodeLabel(id)).filter(Boolean).join(', ');
      s += `\n[${g.name}]: ${memberNames}`;
    });
  }

  // Connections — groups are treated as named waypoints, wires pass through them
  if (S.wires.length) {
    s += '\n\n── CONNECTIONS ──';
    S.wires.forEach(w => {
      const la = S.groups?.[w.a] ? `[${S.groups[w.a].name}]` : nodeLabel(w.a);
      const lb = S.groups?.[w.b] ? `[${S.groups[w.b].name}]` : nodeLabel(w.b);
      const rel = w.chemistry ? ` (${w.chemistry})` : '';
      s += `\n${la} → ${lb}${rel}`;
    });
  }

  if (dirNotes) s += `\n\n── DIRECTOR VISION ──\n${dirNotes}`;
  return s;
}

// ─────────────────────────────────────────────
// SCENE PREVIEW
// ─────────────────────────────────────────────
async function runPreview() {
  const summary = buildSummary();
  if (!summary) { notify('Add nodes first'); return; }
  const out = document.getElementById('script-output');
  out.innerHTML = `<div style="display:flex;gap:8px;align-items:center;color:var(--text-muted);font-style:italic"><div class="dots"><span></span><span></span><span></span></div> generating preview...</div>`;
  switchTab('script', null);
  try {
    const text = await callAI(
      `Write 3 to 4 short sentences about what is happening in the scene. Use the simplest words possible. Short sentences. Anyone should be able to read it and picture exactly what is going on. Follow the seed direction — it changes everything.`,
      `${getSeedInstruction()}\n\nNodes:\n${summary}`
    );
    out.textContent = text;
    out.dataset.seedLabel = getSeedLabel();
  } catch(e) { out.textContent = 'Error — check API key in Room tab'; }
}

// ─────────────────────────────────────────────
// GENERATE MODAL
// ─────────────────────────────────────────────
function openGenModal() {
  document.getElementById('gen-modal').classList.add('visible');
  document.getElementById('gen-seed-label').textContent = getSeedLabel();
  runGenTab(S.genTab);
  ftuxNotify('genOpen');
}

function closeGenModal() {
  document.getElementById('gen-modal').classList.remove('visible');
  ftuxNotify('genClose');
}

function switchGenTab(tab, el) {
  document.querySelectorAll('.gen-tab').forEach(t => t.classList.remove('active'));
  el?.classList.add('active');
  S.genTab = tab;
  runGenTab(tab);
}

async function runGenTab(tab) {
  const summary = buildSummary();
  const out = document.getElementById('gen-output');
  if (!summary) { out.innerHTML = `<span style="color:var(--text-muted);font-style:italic">Add nodes to the canvas first.</span>`; return; }
  out.innerHTML = `<div style="display:flex;gap:8px;align-items:center;color:var(--text-muted);font-style:italic"><div class="dots"><span></span><span></span><span></span></div> writing...</div>`;

  const systems = {
    script: `Write a short scene using very simple, everyday words. Short sentences. Easy to read. Natural conversation. Anyone — even someone who never reads scripts — should be able to picture exactly what is happening. No fancy words. No long sentences. Follow the seed direction — it changes the mood and angle of everything.`,
    reactions: `For each character in the scene, write four things in plain simple words: what they are thinking inside their head, what they actually do, what they say out loud, and how they feel. Keep it short and real. Use the simplest words possible. Follow the seed direction closely.`,
    beats: `Break the scene into 5 to 8 short moments. For each moment write: what happens, how the people feel, and what changes. 2 to 3 short sentences each. Use simple everyday words. Follow the seed direction.`,
    screenplay: `Write a screenplay scene. Use the standard format: scene heading at the top, short action lines, character name above each line of dialogue. Keep all the words simple and easy to read. Short sentences. Anyone should understand it. Follow the seed direction for the mood and tone.`,
  };

  try {
    const text = await callAI(
      systems[tab] + `\n\nIMPORTANT: Always use the simplest words possible. Write like you are explaining the scene to a friend. The seed direction below changes everything about the mood and angle — follow it strictly.`,
      `${getSeedInstruction()}\n\nStory:\n${summary}`,
      1000
    );
    out.textContent = text;
    document.getElementById('gen-seed-label').textContent = getSeedLabel();
  } catch(e) { out.innerHTML = `<span style="color:var(--c-char)">Error — check your API key in the Room tab.</span>`; }
}

function regenCurrent() { runGenTab(S.genTab); }

function copyGen() {
  navigator.clipboard.writeText(document.getElementById('gen-output').textContent||'')
    .then(() => notify('Copied'));
}

function saveAsBeat() {
  const content = document.getElementById('gen-output').textContent;
  if (!content) return;
  const w = document.getElementById('canvas-wrapper');
  const x = snap((w.offsetWidth/2 - S.pan.x)/S.scale - 100);
  const y = snap((w.offsetHeight/2 - S.pan.y)/S.scale - 40);
  const id = createNode('beat','beat', x, y, { content: content.substring(0,200), preview: content.substring(0,80) });
  closeGenModal();
  notify('Saved as Beat node');
}

// ─────────────────────────────────────────────
// COMMAND BAR
// ─────────────────────────────────────────────
function toggleCmd() {
  S.cmdOpen = !S.cmdOpen;
  const bar = document.getElementById('command-bar');
  bar.classList.toggle('visible', S.cmdOpen);
  if (S.cmdOpen) {
    document.getElementById('cmd-input').value = '';
    document.getElementById('cmd-input').focus();
    updateCmdResults('');
  }
}

function closeCmd() {
  S.cmdOpen = false;
  document.getElementById('command-bar').classList.remove('visible');
}

let cmdFocused = 0;

function updateCmdResults(q) {
  const res = document.getElementById('cmd-results');
  cmdFocused = 0;
  const lower = q.toLowerCase();

  let items = NODE_DEFS.filter(d =>
    !q || d.label.toLowerCase().includes(lower) || d.cat.toLowerCase().includes(lower) || d.type.toLowerCase().includes(lower)
  );

  if (!items.length && q.length > 3) {
    items = [{ type:'__prompt', cat:'director', icon:`<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>`, label:`Generate: "${q}"` }];
  }

  res.innerHTML = items.slice(0,8).map((d,i) => {
    const c = CATS[d.cat] || CATS.director;
    return `<div class="cmd-item ${i===0?'focused':''}" data-type="${d.type}" data-cat="${d.cat}" data-q="${q}"
      onclick="cmdSelect(this)" onmouseover="focusCmd(this)">
      <div class="cmd-item-icon" style="color:${c.color}">${d.icon}</div>
      <span class="cmd-item-label">${d.label}</span>
      <span class="cmd-item-cat">${d.cat.toUpperCase()}</span>
    </div>`;
  }).join('');
}

function focusCmd(el) {
  document.querySelectorAll('.cmd-item').forEach(e => e.classList.remove('focused'));
  el.classList.add('focused');
}

function cmdSelect(el) {
  const type = el.dataset.type;
  const cat = el.dataset.cat;
  if (type === '__prompt') {
    document.getElementById('dock-input').value = el.dataset.q;
    closeCmd();
    if (!S.dockOpen) toggleDock();
    return;
  }
  addNodeCenter(type, cat);
  closeCmd();
}

function handleCmdKey(e) {
  const items = document.querySelectorAll('.cmd-item');
  if (e.key === 'ArrowDown') { cmdFocused = (cmdFocused+1)%items.length; items.forEach((el,i) => el.classList.toggle('focused', i===cmdFocused)); }
  if (e.key === 'ArrowUp') { cmdFocused = (cmdFocused-1+items.length)%items.length; items.forEach((el,i) => el.classList.toggle('focused', i===cmdFocused)); }
  if (e.key === 'Enter') { const f = document.querySelector('.cmd-item.focused'); if(f) cmdSelect(f); }
  if (e.key === 'Escape') closeCmd();
}

// ─────────────────────────────────────────────
// PROMPT DOCK
// ─────────────────────────────────────────────
function toggleDock() {
  S.dockOpen = !S.dockOpen;
  document.getElementById('prompt-dock').classList.toggle('expanded', S.dockOpen);
  // Slide ? button up with dock
  const dock = document.getElementById('prompt-dock');
  const helpBtn = document.getElementById('help-btn');
  if (helpBtn) {
    if (S.dockOpen) {
      const dockH = dock.offsetHeight;
      helpBtn.style.bottom = (dockH + 15 + 12) + 'px';
    } else {
      helpBtn.style.bottom = (38 + 8 + 12) + 'px';
    }
  }
  if (S.dockOpen) setTimeout(() => document.getElementById('dock-input')?.focus(), 300);
}

function useDockChip(el) {
  document.getElementById('dock-input').value = el.textContent;
  if (!S.dockOpen) toggleDock();
}

// ── Output node generators ──
// Build config instruction string from output node data
function getOutputNodeConfig(nodeData) {
  const lines = [];
  if (nodeData?.format)   lines.push(`Format: ${nodeData.format}`);
  if (nodeData?.audience) lines.push(`Target audience: ${nodeData.audience}`);
  if (nodeData?.duration) lines.push(`Length/duration: ${nodeData.duration}`);
  if (nodeData?.tone)     lines.push(`Tone: ${nodeData.tone}`);
  if (nodeData?.dialogue) lines.push(`Dialogue style: ${nodeData.dialogue}`);
  return lines.length ? `\n\n── OUTPUT CONFIG ──\n${lines.join('\n')}` : '';
}

async function generatePreviewNode(id) {
  const node = S.nodes[id];
  if (!node) return;
  const btn = document.querySelector(`#${id} .node-output-gen-btn`);
  const out = document.getElementById(`output_${id}`);
  if (btn) btn.textContent = 'generating...';
  if (out) out.innerHTML = '<span class="node-output-empty">Writing preview...</span>';
  const summary = buildSummary();
  if (!summary) { if(out) out.innerHTML='<span class="node-output-empty">Add more cards first.</span>'; if(btn) btn.innerHTML='<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg></span>GENERATE PREVIEW'; return; }
  const cfg = getOutputNodeConfig(node.data);
  try {
    const text = await callAI(
      `Write a 3-4 sentence story preview. Use the simplest everyday words. Short sentences. Quick synopsis — not the full story. Follow all output config instructions exactly. Follow the seed direction.`,
      `${getSeedInstruction()}${cfg}\n\nStory cards:\n${summary}`, 400
    );
    if (out) out.innerHTML = text;
    if (node.data) node.data.content = text;
  } catch(e) {
    if (out) out.innerHTML = '<span class="node-output-empty">Error — check API key in Room tab.</span>';
  } finally {
    if (btn) btn.innerHTML = '<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg></span>REFRESH PREVIEW';
  }
}

async function generateScriptNode(id) {
  const node = S.nodes[id];
  if (!node) return;
  const btn = document.querySelector(`#${id} .node-output-gen-btn`);
  const out = document.getElementById(`output_${id}`);
  if (btn) btn.textContent = 'writing...';
  if (out) out.innerHTML = '<span class="node-output-empty">Writing scene...</span>';
  const summary = buildSummary();
  if (!summary) { if(out) out.innerHTML='<span class="node-output-empty">Add more cards first.</span>'; if(btn) btn.innerHTML='<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>GENERATE SCRIPT'; return; }
  const cfg = getOutputNodeConfig(node.data);
  const formatHint = node.data?.format
    ? `Write this as a ${node.data.format}.`
    : 'Write a short scene script.';
  try {
    const text = await callAI(
      `${formatHint} Follow all output config instructions exactly — format, audience, length, tone, and dialogue style must all be respected. Simple clear language. Natural conversation. One focused scene. Follow the seed direction for mood.`,
      `${getSeedInstruction()}${cfg}\n\nStory cards:\n${summary}`, 1200
    );
    if (out) out.innerHTML = text;
    if (node.data) node.data.content = text;
  } catch(e) {
    if (out) out.innerHTML = '<span class="node-output-empty">Error — check API key in Room tab.</span>';
  } finally {
    if (btn) btn.innerHTML = '<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg></span>REFRESH SCRIPT';
  }
}

// ─────────────────────────────────────────────
// PROGRESS BAR
// ─────────────────────────────────────────────
let _progressTimer = null;
function showProgress() {
  S.isGenerating = true;
  const fill = document.getElementById('progress-fill');
  if (!fill) return;
  clearTimeout(_progressTimer);
  fill.classList.add('active');
}
function hideProgress() {
  S.isGenerating = false;
  const fill = document.getElementById('progress-fill');
  if (!fill) return;
  _progressTimer = setTimeout(() => fill.classList.remove('active'), 300);
}

// ─────────────────────────────────────────────
// ENTER KEY — refresh output nodes
// ─────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
  if (!S.selected) return;
  const node = S.nodes[S.selected];
  if (!node) return;
  if (node.type === 'preview') { e.preventDefault(); generatePreviewNode(S.selected); }
  else if (node.type === 'script') { e.preventDefault(); generateScriptNode(S.selected); }
});

function clearCanvas() {
  if (!Object.keys(S.nodes).length && !Object.keys(S.groups||{}).length) { notify('Canvas is already empty'); return; }
  Object.keys(S.nodes).forEach(id => deleteNode(id));
  if (S.groups) {
    Object.keys(S.groups).forEach(id => {
      document.getElementById(id)?.remove();
      delete S.groups[id];
    });
  }
  S.wires = []; redrawWires();
  notify('Canvas cleared');
}

function newCanvas() {
  clearCanvas();
  document.getElementById('dock-input').value = '';
  document.getElementById('director-notes').value = '';
  document.getElementById('seed-num').value = Math.floor(Math.random()*9000)+1000;
  document.getElementById('seed-ctx').value = '';
  document.querySelectorAll('.seed-chip').forEach(c => c.classList.remove('active'));
  S.pan = {x:0,y:0}; S.scale = 1; applyTransform();
  notify('New story started');
}

async function runDockGen() {
  const input = document.getElementById('dock-input').value.trim();
  if (!input) return;
  const btn = document.querySelector('.dock-gen-btn');
  if (btn) { btn.classList.add('loading'); btn.textContent = 'BUILDING...'; }
  notify('Reading your story idea...');

  const system = `You are a story structure AI. Given a story idea, output a JSON array of story cards.

Each card must have:
- "type": one of: location, era, weather, time, person, emotion, animal, director, genre, mood, prop, action, conflict, backstory, consequence, beat
- "name": short vivid label (2-5 words)
- "desc": 1-2 rich specific sentences
- "fields": ALL relevant fields fully filled — person: {age,archetype,psychology,speech,state,backstory}, location: {geography,desc}, mood: {mood,palette}, conflict: {type,desc}, emotion: {primary,intensity}
- "role": "start" | "middle" | "end" — exactly one start, one end

Rules:
- 5 to 8 cards. Always include at least one person and one location.
- Include at least: one location/era/weather (scene setting), one person (cast), one conflict or backstory (narrative)
- Output ONLY valid JSON array — no markdown, no explanation.`;

  try {
    const raw = await callAI(system, `Story idea: "${input}"\n\nBuild complete story cards with full details.`, 1500);
    const cards = JSON.parse(raw.replace(/\`\`\`json|\`\`\`/g,'').trim());
    if (!Array.isArray(cards) || !cards.length) throw new Error('No cards');

    // Sort: start → middle → end
    const sorted = [
      ...cards.filter(c => c.role === 'start'),
      ...cards.filter(c => c.role !== 'start' && c.role !== 'end'),
      ...cards.filter(c => c.role === 'end'),
    ];

    // Build all nodes first (no wiring yet)
    const createdIds = {};
    // Temporary off-screen placement
    for (const c of sorted) {
      await new Promise(r => setTimeout(r, 200));
      const data = { _desc: c.desc || '', ...(c.fields || {}) };
      if (c.name) data.name = c.name;
      const id = createNode(c.type || 'person', c.type || 'person', -9999, -9999, data);
      if (id) createdIds[c.name] = id;
    }

    await new Promise(r => setTimeout(r, 300));

    // Group by category
    const GROUPS_ORDER = ['SCENE SETTING', 'CAST', 'NARRATIVE', 'DIRECTOR'];
    const CATEGORY_MAP = {
      'SCENE SETTING': ['location','era','weather','time','prop'],
      'CAST':          ['person','animal','emotion'],
      'NARRATIVE':     ['conflict','backstory','consequence'],
      'DIRECTOR':      ['director'],
    };

    // Assign cards to groups
    const groupMembers = {}; // groupName → [nodeId]
    const ungrouped = []; // nodeIds not in any group (beat, action, etc.)
    const idList = Object.values(createdIds);

    GROUPS_ORDER.forEach(name => {
      const types = CATEGORY_MAP[name];
      const members = idList.filter(id => { const n=S.nodes[id]; return n && types.includes(n.type); });
      if (members.length) groupMembers[name] = members;
    });
    idList.forEach(id => {
      const inGroup = Object.values(groupMembers).some(m => m.includes(id));
      if (!inGroup) ungrouped.push(id);
    });

    // Layout: left to right
    // Slots: [ungrouped start?] [groups in order] [ungrouped end/beat] [Preview Script]
    const w = document.getElementById('canvas-wrapper');
    const vw = w.offsetWidth, vh = w.offsetHeight;
    const centerY = snap((vh/2 - S.pan.y) / S.scale);

    const GROUP_W = 360, GROUP_H = 240, GROUP_GAP = 120;
    const NODE_W = 220, NODE_H = 130;
    let curX = snap((vw*0.08 - S.pan.x) / S.scale);

    // Helper to create a group box
    function makeGroupBox(gname, members, gx, gy, gw, gh) {
      const gid = 'g'+(++groupCount);
      const el = document.createElement('div');
      el.className='group-node'; el.id=gid;
      el.style.left=gx+'px'; el.style.top=gy+'px';
      el.style.width=gw+'px'; el.style.height=gh+'px';
      const label = document.createElement('div');
      label.className='group-label'; label.contentEditable='true';
      label.textContent=gname;
      label.onpointerdown=e=>e.stopPropagation();
      label.addEventListener('keydown',e=>{if(e.key==='Delete'||e.key==='Backspace')e.stopPropagation();});
      label.addEventListener('blur',()=>{if(S.groups[gid])S.groups[gid].name=label.textContent.trim()||gname; snapshotState();});
      el.appendChild(label);
      const portIn=document.createElement('div');
      portIn.className='group-port in'; portIn.dataset.id=gid; portIn.dataset.dir='in';
      portIn.onpointerdown=e=>startWire(e,gid);
      const portOut=document.createElement('div');
      portOut.className='group-port out'; portOut.dataset.id=gid; portOut.dataset.dir='out';
      portOut.onpointerdown=e=>startWire(e,gid);
      el.appendChild(portIn); el.appendChild(portOut);
      el.addEventListener('click',e=>{
        if(e.target===label||e.target.classList.contains('group-port'))return;
        document.querySelectorAll('.group-node').forEach(g=>g.classList.remove('selected'));
        el.classList.add('selected'); selectedGroup=gid;
      });
      makeDraggableGroup(el,gid);
      members.forEach(id=>{const nel=document.getElementById(id);if(nel)nel.dataset.inGroup=gid;});
      document.getElementById('canvas').insertBefore(el,document.getElementById('canvas').firstChild);
      S.groups[gid]={id:gid,name:gname,nodeIds:[...members],x:gx,y:gy,w:gw,h:gh};
      return gid;
    }

    // Place ungrouped start node first (if any start-role node is ungrouped)
    const startId = createdIds[sorted[0]?.name];
    const startIsUngrouped = startId && ungrouped.includes(startId);
    const groupIds = []; // [gid] in order left to right
    const slotOrder = []; // [{type:'node',id} | {type:'group',gid}] for wiring

    if (startIsUngrouped) {
      const nel = document.getElementById(startId);
      const n = S.nodes[startId];
      if (n && nel) {
        n.x = curX; n.y = snap(centerY - NODE_H/2);
        nel.style.left=n.x+'px'; nel.style.top=n.y+'px';
      }
      slotOrder.push({type:'node', id:startId});
      curX = snap(curX + NODE_W + GROUP_GAP);
    }

    // Place each group (skip if only 1 member — place as standalone node)
    for (const gname of GROUPS_ORDER) {
      const members = groupMembers[gname];
      if (!members || !members.length) continue;

      // Single member — don't wrap in group, place as standalone node
      if (members.length === 1) {
        const id = members[0];
        const n=S.nodes[id]; const nel=document.getElementById(id);
        if(n&&nel){
          n.x=curX; n.y=snap(centerY-NODE_H/2);
          nel.style.left=n.x+'px'; nel.style.top=n.y+'px';
        }
        slotOrder.push({type:'node', id});
        curX=snap(curX+NODE_W+GROUP_GAP);
        continue;
      }

      // Single horizontal row — all members side by side
      const cols = members.length;
      const rows = 1;
      const pad = 24;
      const innerW = cols * NODE_W + (cols - 1) * pad + pad * 2;
      const innerH = NODE_H + pad * 2 + 20;
      const gw = snap(innerW);
      const gh = snap(innerH);
      const gx = curX;
      const gy = snap(centerY - gh/2);

      // Place member nodes in a single horizontal row
      members.forEach((id, i) => {
        const nx = snap(gx + pad + i * (NODE_W + pad));
        const ny = snap(gy + pad + 20);
        const n = S.nodes[id]; if(!n)return;
        n.x=nx; n.y=ny;
        const nel=document.getElementById(id);
        if(nel){nel.style.left=nx+'px'; nel.style.top=ny+'px';}
      });

      // (member serial wiring done in final batch below)

      const gid = makeGroupBox(gname, members, gx, gy, gw, gh);
      groupIds.push(gid);
      slotOrder.push({type:'group', gid, members});
      curX = snap(gx + gw + GROUP_GAP);
    }

    // Place remaining ungrouped nodes (beats, actions, etc.) after groups
    const remainingUngrouped = ungrouped.filter(id => id !== startId);
    for (const id of remainingUngrouped) {
      const n=S.nodes[id]; const nel=document.getElementById(id);
      if(n&&nel){ n.x=curX; n.y=snap(centerY-NODE_H/2); nel.style.left=n.x+'px'; nel.style.top=n.y+'px'; }
      slotOrder.push({type:'node', id});
      curX=snap(curX+NODE_W+GROUP_GAP);
    }

    // Add Preview Script node at the end
    await new Promise(r=>setTimeout(r,150));
    const previewId = createNode('preview','beat',curX,snap(centerY-NODE_H/2),{name:'Story Preview'});
    if(previewId) slotOrder.push({type:'node',id:previewId});

    await new Promise(r=>setTimeout(r,300));

    // Batch all wires — push directly, single redraw at end
    function pushWire(a, b) {
      if (!a || !b || a === b) return;
      if (S.wires.find(w => (w.a===a&&w.b===b)||(w.a===b&&w.b===a))) return;
      S.wires.push({ a, b, chemistry: null });
    }

    // 1. Wire inside each group: serial members + Group IN → first + last → Group OUT
    slotOrder.forEach(slot => {
      if (slot.type !== 'group') return;
      const g = S.groups[slot.gid];
      if (!g || !g.nodeIds.length) return;
      // Serial wiring between members inside
      for (let i=0; i<g.nodeIds.length-1; i++) pushWire(g.nodeIds[i], g.nodeIds[i+1]);
      // Group IN (A) → first member
      pushWire(slot.gid, g.nodeIds[0]);
      // Last member → Group OUT (B)
      pushWire(g.nodeIds[g.nodeIds.length-1], slot.gid);
    });

    // 2. Wire slots left to right (external chain)
    for (let i=0; i<slotOrder.length-1; i++) {
      const a=slotOrder[i], b=slotOrder[i+1];
      pushWire(a.type==='group' ? a.gid : a.id, b.type==='group' ? b.gid : b.id);
    }

    redrawWires();
    notify(`Built ${sorted.length} cards — linear story flow ready`);
    setTimeout(()=>{if(S.dockOpen)toggleDock();},1000);
    setTimeout(()=>fitAllNodes(),600);
    snapshotState();

  } catch(err) {
    notify('Could not build — try rephrasing your idea');
    console.error(err);
  } finally {
    if(btn){btn.classList.remove('loading');btn.innerHTML='<span class="ic" style="margin-right:4px"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg></span>BUILD<br>STORY CARDS';}
  }
}

// ─────────────────────────────────────────────
function showCtx(x, y) {
  const m = document.getElementById('ctx-menu');
  m.style.left = x+'px'; m.style.top = y+'px'; m.style.display = 'block';
}
document.addEventListener('click', () => { document.getElementById('ctx-menu').style.display='none'; });

function ctxAction(action) {
  const id = S.ctxTarget;
  const node = S.nodes[id];
  if (!node) return;
  const el = document.getElementById(id);

  if (action === 'delete') deleteNode(id);
  else if (action === 'edit') openInlineEdit(id);
  else if (action === 'fork') {
    const newId = createNode(node.type, node.cat, snap(node.x + 5*GRID), snap(node.y + 2*GRID), {...node.data});
    const newEl = document.getElementById(newId);
    if (newEl) {
      const badge = document.createElement('div');
      badge.style.cssText = 'position:absolute;top:-8px;right:-8px;background:#a78bfa;color:white;font-size:8px;padding:1px 5px;border-radius:2px;letter-spacing:0.05em';
      badge.textContent = 'FORK';
      newEl.appendChild(badge);
    }
    notify('Fork created');
  }
  else if (action === 'duplicate') {
    createNode(node.type, node.cat, snap(node.x + 3*GRID), snap(node.y + 3*GRID), {...node.data});
    notify('Duplicated');
  }
  else if (action === 'beat') {
    const content = node.data._notes || node.data.content || node.data.desc || node.data.event || '';
    createNode('beat','beat', snap(node.x + 8*GRID), snap(node.y), { content, preview: content.substring(0,80) });
    notify('Saved as Beat node');
  }
}

// ─────────────────────────────────────────────
// GROUPS
// ─────────────────────────────────────────────
// S.groups = { gid: { id, name, nodeIds, x, y, w, h } }
let groupCount = 0;
let selectedGroup = null;
let copiedNodeId = null; // for same-ID copy

function groupSelectedNodes() {
  const selectedIds = S.selectedNodes?.length ? [...S.selectedNodes] : (S.selected ? [S.selected] : []);
  if (selectedIds.length < 2) { notify('Select 2 or more cards to group (Shift+click or Shift+drag)'); return; }

  // Use stored canvas-space x,y from S.nodes (not getBoundingClientRect which is viewport)
  let minX=Infinity, minY=Infinity, maxX=-Infinity, maxY=-Infinity;
  selectedIds.forEach(id => {
    const n = S.nodes[id]; if (!n) return;
    const el = document.getElementById(id);
    const w = el ? el.offsetWidth  : 200;
    const h = el ? el.offsetHeight : 120;
    minX = Math.min(minX, n.x); minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + w); maxY = Math.max(maxY, n.y + h);
  });

  const pad = 20;
  const gid = 'g' + (++groupCount);
  const gx = snap(minX - pad), gy = snap(minY - pad - 16);
  const gw = snap(maxX - minX + pad*2), gh = snap(maxY - minY + pad*2 + 16);

  const el = document.createElement('div');
  el.className = 'group-node';
  el.id = gid;
  el.style.left = gx+'px'; el.style.top = gy+'px';
  el.style.width = gw+'px'; el.style.height = gh+'px';

  const label = document.createElement('div');
  label.className = 'group-label';
  label.contentEditable = 'true';
  label.textContent = 'GROUP';
  label.onpointerdown = e => e.stopPropagation();
  // Prevent Delete/Backspace inside label from deleting the group
  label.addEventListener('keydown', e => {
    if (e.key === 'Delete' || e.key === 'Backspace') e.stopPropagation();
  });
  label.addEventListener('blur', () => {
    if (S.groups[gid]) S.groups[gid].name = label.textContent.trim() || 'GROUP';
    snapshotState();
  });
  el.appendChild(label);

  const portIn  = document.createElement('div');
  portIn.className  = 'group-port in';  portIn.dataset.id = gid; portIn.dataset.dir = 'in';
  portIn.onpointerdown = e => startWire(e, gid);
  const portOut = document.createElement('div');
  portOut.className = 'group-port out'; portOut.dataset.id = gid; portOut.dataset.dir = 'out';
  portOut.onpointerdown = e => startWire(e, gid);
  el.appendChild(portIn); el.appendChild(portOut);

  el.addEventListener('click', e => {
    if (e.target === label || e.target.classList.contains('group-port')) return;
    document.querySelectorAll('.group-node').forEach(g => g.classList.remove('selected'));
    el.classList.add('selected');
    selectedGroup = gid;
  });

  makeDraggableGroup(el, gid);

  // Mark member nodes so their ports appear internal
  selectedIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.dataset.inGroup = gid;
  });

  // Insert behind all nodes
  const canvas = document.getElementById('canvas');
  canvas.insertBefore(el, canvas.firstChild);
  S.groups[gid] = { id:gid, name:'GROUP', nodeIds:[...selectedIds], x:gx, y:gy, w:gw, h:gh };

  const rerouted = 0; // wires kept as-is, user manages group IN/OUT manually

  // Clear selection
  S.selectedNodes = []; S.selected = null;
  document.querySelectorAll('.node-card.selected').forEach(c => c.classList.remove('selected'));
  notify(`Grouped ${selectedIds.length} cards — wire Group IN/OUT to connect externally`);
  snapshotState();
  redrawWires();
}

function makeDraggableGroup(el, gid) {
  let mode = null; // 'move' | 'resize-e' | 'resize-s' | 'resize-se' | etc.
  let sx, sy, ox, oy, ow, oh;
  const EDGE = 10; // px from edge to detect resize zone

  function getCursor(e) {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const w = r.width, h = r.height;
    const onL = x < EDGE, onR = x > w - EDGE;
    const onT = y < EDGE, onB = y > h - EDGE;
    if (onT && onL) return 'nw-resize';
    if (onT && onR) return 'ne-resize';
    if (onB && onL) return 'sw-resize';
    if (onB && onR) return 'se-resize';
    if (onT) return 'n-resize';
    if (onB) return 's-resize';
    if (onL) return 'w-resize';
    if (onR) return 'e-resize';
    return 'move';
  }

  el.addEventListener('pointermove', e => {
    if (mode) return;
    if (e.target.classList.contains('group-port') || e.target.classList.contains('group-label')) return;
    el.style.cursor = getCursor(e);
  });

  el.addEventListener('mouseleave', () => { if (!mode) el.style.cursor = ''; });

  el.addEventListener('pointerdown', e => {
    if (e.target.classList.contains('group-port') || e.target.classList.contains('group-label')) return;
    e.stopPropagation();
    const cur = getCursor(e);
    mode = cur;
    sx = e.clientX; sy = e.clientY;
    ox = parseInt(el.style.left) || 0;
    oy = parseInt(el.style.top)  || 0;
    ow = el.offsetWidth;
    oh = el.offsetHeight;

    function onMove(me) {
      const ddx = (me.clientX - sx) / S.scale;
      const ddy = (me.clientY - sy) / S.scale;
      let nx = ox, ny = oy, nw = ow, nh = oh;

      if (mode === 'move') {
        nx = snap(ox + ddx); ny = snap(oy + ddy);
        // Move member nodes with group
        const g = S.groups[gid];
        if (g) {
          const dx2 = nx - g.x, dy2 = ny - g.y;
          g.nodeIds.forEach(id => {
            const n = S.nodes[id]; if (!n) return;
            const nel = document.getElementById(id); if (!nel) return;
            n.x = snap(n.x + dx2); n.y = snap(n.y + dy2);
            nel.style.left = n.x + 'px'; nel.style.top = n.y + 'px';
          });
          g.x = nx; g.y = ny;
        }
        el.style.left = nx + 'px'; el.style.top = ny + 'px';
      } else {
        // Resize — handle each edge direction
        if (mode.includes('e'))  { nw = Math.max(120, snap(ow + ddx)); }
        if (mode.includes('s'))  { nh = Math.max(80,  snap(oh + ddy)); }
        if (mode.includes('w'))  { nx = snap(ox + ddx); nw = Math.max(120, snap(ow - ddx)); }
        if (mode.includes('n'))  { ny = snap(oy + ddy); nh = Math.max(80,  snap(oh - ddy)); }
        el.style.left = nx + 'px'; el.style.top  = ny + 'px';
        el.style.width = nw + 'px'; el.style.height = nh + 'px';
        const g = S.groups[gid];
        if (g) { g.x = nx; g.y = ny; g.w = nw; g.h = nh; }
      }
      redrawWires();
    }

    function onUp() {
      mode = null;
      el.style.cursor = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    }

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });
}

// ── Drag node over group → suck-in effect ──
// Called from makeDraggable during node drag
function checkGroupAccept(nodeId, nodeX, nodeY, nodeW, nodeH) {
  let accepted = null;
  document.querySelectorAll('.group-node').forEach(gel => {
    const gid = gel.id;
    const g = S.groups[gid];
    if (!g) return;
    if (g.nodeIds.includes(nodeId)) return; // already in this group
    // Check if node overlaps group
    const gx=g.x, gy=g.y, gw=g.w, gh=g.h;
    if (nodeX < gx+gw && nodeX+nodeW > gx && nodeY < gy+gh && nodeY+nodeH > gy) {
      gel.classList.add('accepting');
      accepted = gid;
    } else {
      gel.classList.remove('accepting');
    }
  });
  return accepted;
}

function addNodeToGroup(nodeId, gid, dropX, dropY) {
  const g = S.groups[gid];
  const gel = document.getElementById(gid);
  const nel = document.getElementById(nodeId);
  if (!g || !gel || !nel) return;
  if (g.nodeIds.includes(nodeId)) return;

  // Remove from any existing group
  Object.values(S.groups).forEach(og => {
    if (og.id !== gid) og.nodeIds = og.nodeIds.filter(id => id !== nodeId);
  });

  g.nodeIds.push(nodeId);
  nel.dataset.inGroup = gid;

  const pad = 24;
  const nw = nel.offsetWidth || 200, nh = nel.offsetHeight || 120;

  // Snap to nearest grid point to drop position, clamped inside group with padding
  let bestX = snap(dropX ?? (g.x + pad));
  let bestY = snap(dropY ?? (g.y + pad + 20));

  // Clamp to group interior
  bestX = Math.max(snap(g.x + pad), Math.min(bestX, snap(g.x + g.w - nw - pad)));
  bestY = Math.max(snap(g.y + pad + 20), Math.min(bestY, snap(g.y + g.h - nh - pad)));

  // Check overlap — if overlaps, nudge to nearest clear spot around drop point
  let overlaps = true, attempts = 0;
  while (overlaps && attempts < 20) {
    overlaps = false;
    g.nodeIds.filter(id => id !== nodeId).forEach(id => {
      const mn = S.nodes[id]; if (!mn) return;
      const mel = document.getElementById(id);
      const mw = mel?.offsetWidth||200, mh = mel?.offsetHeight||120;
      if (bestX < mn.x+mw+16 && bestX+nw+16 > mn.x && bestY < mn.y+mh+16 && bestY+nh+16 > mn.y) {
        overlaps = true;
        bestX = snap(bestX + GRID * 3); // nudge right
      }
    });
    attempts++;
  }

  // Expand group if needed to fit the node
  const neededW = bestX + nw + pad - g.x;
  const neededH = bestY + nh + pad - g.y;
  let changed = false;
  if (neededW > g.w) { g.w = snap(neededW); gel.style.width = g.w+'px'; changed = true; }
  if (neededH > g.h) { g.h = snap(neededH); gel.style.height = g.h+'px'; changed = true; }
  if (changed) {
    gel.style.transition = 'width 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1)';
    setTimeout(() => { gel.style.transition = ''; }, 350);
  }

  // Animate: scale down from current pos, then slide to target
  const n = S.nodes[nodeId];
  if (n) {
    nel.style.transition = 'left 0.35s cubic-bezier(0.16,1,0.3,1), top 0.35s cubic-bezier(0.16,1,0.3,1), transform 0.2s';
    nel.style.transform = 'scale(0.85)';
    setTimeout(() => {
      n.x = bestX; n.y = bestY;
      nel.style.left = bestX+'px'; nel.style.top = bestY+'px';
      nel.style.transform = 'scale(1)';
      setTimeout(() => { nel.style.transition = ''; nel.style.transform = ''; redrawWires(); }, 380);
    }, 60);
  }

  // Glow flash on group
  gel.style.transition = 'border-color 0.1s, box-shadow 0.1s';
  gel.style.borderColor = 'rgba(245,158,11,0.9)';
  gel.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.25), 0 0 60px rgba(245,158,11,0.2)';
  setTimeout(() => {
    gel.classList.remove('accepting');
    gel.style.borderColor = '';
    gel.style.boxShadow = '';
    gel.style.transition = '';
  }, 600);

  notify(`Added to ${g.name}`);
  redrawWires();
}

// ─────────────────────────────────────────────
// COPY / PASTE (same-ID shared node)
// ─────────────────────────────────────────────
function copyNode(id) {
  copiedNodeId = id;
  notify(`Card "${S.nodes[id]?.data?.name || id}" copied — paste to share same card in another scene`);
}

function pasteNode() {
  if (!copiedNodeId || !S.nodes[copiedNodeId]) { notify('Nothing copied'); return; }
  const src = S.nodes[copiedNodeId];
  const w = document.getElementById('canvas-wrapper');
  const x = snap((w.offsetWidth/2 - S.pan.x)/S.scale + Math.random()*80 - 40);
  const y = snap((w.offsetHeight/2 - S.pan.y)/S.scale + Math.random()*80 - 40);
  // Create new node with identical data — shared identity via same name
  createNode(src.type, src.cat, x, y, { ...src.data });
  notify(`Shared card "${src.data?.name || src.type}" placed`);
}

// Add copy to context menu action
function ctxCopyNode() {
  if (S.ctxTarget) copyNode(S.ctxTarget);
}

// updateActDots — updates scene dot indicators in spine act zones
function updateActDots() {
  ['1','2','3'].forEach(n => {
    const el = document.getElementById('dots'+n);
    if (el) el.innerHTML = '';
  });
  // Count beat nodes per act
  Object.values(S.nodes).forEach(node => {
    if (node.type !== 'beat') return;
    const act = node.data?.act || 'Act I';
    const num = act.includes('II') ? (act.includes('III') ? '3' : '2') : '1';
    const el = document.getElementById('dots'+num);
    if (el) {
      const dot = document.createElement('div');
      dot.className = 'act-dot';
      el.appendChild(dot);
    }
  });
}

function deleteNode(id) {
  document.getElementById(id)?.remove();
  S.wires = S.wires.filter(w => w.a !== id && w.b !== id);
  // Remove from any group
  Object.values(S.groups||{}).forEach(g => { g.nodeIds = g.nodeIds.filter(nid => nid !== id); });
  delete S.nodes[id];
  if (S.selected === id) {
    S.selected = null;
    const cfg = document.getElementById('tab-config');
    if (cfg) cfg.innerHTML = `<div class="config-empty">← select a node<br>to configure it</div>`;
  }
  redrawWires();
}

// ─────────────────────────────────────────────
// SHORTCUTS TOGGLE
// ─────────────────────────────────────────────
function toggleShortcuts() {
  S.shortcutsOpen = !S.shortcutsOpen;
  document.getElementById('shortcut-guide').classList.toggle('visible', S.shortcutsOpen);
}

// ─────────────────────────────────────────────
// NOTIFY
// ─────────────────────────────────────────────
let notifTimer;
function notify(msg) {
  const el = document.getElementById('notif');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(notifTimer);
  notifTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

// ─────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────
function exportStory() {
  const lines = ['STORY ENGINE EXPORT', '==================', ''];
  const notes = document.getElementById('director-notes')?.value;
  if (notes) lines.push('DIRECTOR VISION:\n' + notes, '');
  Object.values(S.nodes).forEach(n => {
    lines.push(`[${n.type.toUpperCase()}] ${n.data.name || n.def.label}`);
    Object.entries(n.data).forEach(([k,v]) => { if (v && k !== 'name') lines.push(`  ${k}: ${v}`); });
    lines.push('');
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'story-export.txt';
  a.click();
}

// ─────────────────────────────────────────────
// TAB SEARCH
// ─────────────────────────────────────────────
function openTabSearch(cursorX, cursorY) {
  // Find nearest grid dot to cursor
  const wrapper = document.getElementById('canvas-wrapper');
  const rect = wrapper.getBoundingClientRect();
  const step = GRID * S.scale;
  const offX = S.pan.x % step;
  const offY = S.pan.y % step;
  const localX = cursorX - rect.left;
  const localY = cursorY - rect.top;

  // Snap to nearest dot
  const dotX = Math.round((localX - offX) / step) * step + offX;
  const dotY = Math.round((localY - offY) / step) * step + offY;

  // Convert back to screen coords
  const originX = rect.left + dotX;
  const originY = rect.top + dotY;

  tabSearchOpen = true;
  tabSearchX = cursorX; tabSearchY = cursorY;

  const el = document.getElementById('tab-search');
  const inner = document.getElementById('tab-search-inner');

  // Position popup centered on the dot
  const w = 220, h = 220;
  let left = originX - w / 2;
  let top  = originY - h / 2;
  left = Math.max(8, Math.min(left, window.innerWidth  - w - 8));
  top  = Math.max(8, Math.min(top,  window.innerHeight - h - 8));

  el.style.left = left + 'px';
  el.style.top  = top  + 'px';

  // Set transform-origin to the dot position relative to the popup
  const dotRelX = originX - left;
  const dotRelY = originY - top;
  inner.style.transformOrigin = `${dotRelX}px ${dotRelY}px`;

  el.classList.add('visible');

  document.getElementById('ts-input').value = '';
  tsFocused = 0;
  renderTsRecent();
  renderTsResults('');
  setTimeout(() => document.getElementById('ts-input').focus(), 30);
}

function closeTabSearch() {
  tabSearchOpen = false;
  wireSearchPending = null;
  document.getElementById('tab-search').classList.remove('visible');
}

function renderTsRecent() {
  const cont = document.getElementById('ts-recent');
  const label = document.getElementById('ts-recent-label');
  if (!recentNodes.length) { cont.innerHTML = ''; label.style.display = 'none'; return; }
  label.style.display = '';
  const items = recentNodes.slice(0, 2);
  cont.innerHTML = items.map((r, i) => {
    const def = NODE_DEFS.find(d => d.type === r.type);
    const c = CATS[r.cat];
    return `<div class="ts-item" data-type="${r.type}" data-cat="${r.cat}" onclick="tsPlace('${r.type}','${r.cat}')">
      <div class="ts-dot" style="background:${c.color}"></div>
      <span>${def?.label || r.type}</span>
      <span style="margin-left:auto;font-size:8px;color:var(--text-muted)">${r.cat}</span>
    </div>`;
  }).join('');
}

function renderTsResults(q) {
  const cont = document.getElementById('ts-results');
  const label = document.getElementById('ts-results-label');
  if (!q) { cont.innerHTML = ''; label.style.display = 'none'; return; }
  label.style.display = '';
  const matches = NODE_DEFS.filter(d =>
    d.label.toLowerCase().includes(q.toLowerCase()) ||
    d.type.toLowerCase().includes(q.toLowerCase()) ||
    d.cat.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 3);

  if (!matches.length) {
    cont.innerHTML = `<div style="padding:8px 12px;font-size:10px;color:var(--text-muted);font-style:italic">no match</div>`;
    return;
  }

  cont.innerHTML = matches.map((d, i) => {
    const c = CATS[d.cat];
    return `<div class="ts-item" data-type="${d.type}" data-cat="${d.cat}" onclick="tsPlace('${d.type}','${d.cat}')">
      <div class="ts-dot" style="background:${c.color}"></div>
      <span>${d.label}</span>
      <span style="margin-left:auto;font-size:8px;color:var(--text-muted)">${d.cat}</span>
    </div>`;
  }).join('');
}

function updateTabSearch(q) {
  tsFocused = 0;
  renderTsResults(q);
  updateTsFocus();
}

function tsPlace(type, cat) {
  const wrapper = document.getElementById('canvas-wrapper');
  const rect = wrapper.getBoundingClientRect();
  const x = snap((tabSearchX - rect.left - S.pan.x) / S.scale - 90);
  const y = snap((tabSearchY - rect.top  - S.pan.y) / S.scale - 50);
  const pending = wireSearchPending;
  const newId = createNode(type, cat, x, y);

  if (pending && newId) {
    wireSearchPending = null;
    if (pending.fromPortClass === 'in') createWire(newId, pending.fromId);
    else createWire(pending.fromId, newId);
  }

  // Track recent
  const exists = recentNodes.findIndex(r => r.type === type);
  if (exists !== -1) recentNodes.splice(exists, 1);
  recentNodes.unshift({ type, cat });
  if (recentNodes.length > 2) recentNodes.length = 2;

  closeTabSearch();
}

function handleTabSearchKey(e) {
  const allItems = [...document.querySelectorAll('#ts-recent .ts-item, #ts-results .ts-item')];
  if (e.key === 'ArrowDown') { e.preventDefault(); tsFocused = (tsFocused + 1) % Math.max(1, allItems.length); updateTsFocus(); }
  if (e.key === 'ArrowUp')   { e.preventDefault(); tsFocused = (tsFocused - 1 + allItems.length) % Math.max(1, allItems.length); updateTsFocus(); }
  if (e.key === 'Enter') {
    const focused = allItems[tsFocused];
    if (focused) { tsPlace(focused.dataset.type, focused.dataset.cat); }
  }
  if (e.key === 'Escape') closeTabSearch();
}

function updateTsFocus() {
  const allItems = [...document.querySelectorAll('#ts-recent .ts-item, #ts-results .ts-item')];
  allItems.forEach((el, i) => el.classList.toggle('focused', i === tsFocused));
}

// ─────────────────────────────────────────────
// FTUX — Interactive Demo
// ─────────────────────────────────────────────
const FTUX_KEY = 'storyengine_ftux_v2';

const FTUX_SENTENCES = [
  "Every great story starts somewhere.",
  "Story Engine helps you build your story piece by piece — then writes it for you.",
  "Let's take a quick look around."
];

let ftuxStep = 0;
let ftuxBgRaf, ftuxBgT = 0;
let ftuxDemoNodeA = null, ftuxDemoNodeB = null;

// Each step: title, body, action hint, target fn, onEnter fn, waitForAction bool
// ─────────────────────────────────────────────
// FTUX STEPS — Mumbai Monsoon fixed story
// ─────────────────────────────────────────────
const FTUX_STEPS = [
  {
    title: "This is your canvas",
    body: "Pan by dragging. Zoom with scroll wheel. Explore the canvas.",
    action: "DRAG OR SCROLL TO CONTINUE — OR TAP NEXT →",
    ring: () => {
      const w = document.getElementById('canvas-wrapper');
      if (!w) return null;
      const r = w.getBoundingClientRect();
      return { x: r.left + 4, y: r.top + 4, w: r.width - 8, h: r.height - 8 };
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      window._ftuxPanZoomWatcher = true;
    }
  },
  {
    title: "Meet your first piece — a Character",
    body: "Cards hold story elements. Click Character in the left panel to place one.",
    action: "CLICK 'CHARACTER' IN THE LEFT PANEL — OR TAP NEXT →",
    ring: () => {
      const item = [...document.querySelectorAll('.lib-item')].find(el => el.dataset.type === 'person');
      if (item) { const r = item.getBoundingClientRect(); return { x:r.left-4, y:r.top-4, w:r.width+8, h:r.height+8 }; }
      return null;
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      const panel = document.getElementById('left-panel');
      S.leftVisible = true; panel.classList.add('open'); updateGridClass();
      setTimeout(() => ftuxUpdateRing(1), 450);
      const existing = Object.keys(S.nodes).find(id => S.nodes[id].type === 'person');
      if (existing) {
        ftuxDemoNodeA = existing;
        setTimeout(() => showFTUXStep(2), 1500);
      } else {
        ftuxWaitForNode('person', (id) => {
          ftuxDemoNodeA = id;
          setTimeout(() => ftuxAutoTypeDesc(ftuxDemoNodeA, "Arjun, 38. Hasn't spoken to his brother in 7 years. Waiting by the window."), 500);
          setTimeout(() => showFTUXStep(2), 3500);
        });
      }
    }
  },
  {
    title: "Quick search — add a Location",
    body: "Press Tab to search and place any card instantly. Try it — search 'Location'.",
    action: "PRESS TAB, SEARCH 'LOCATION', PLACE IT — OR TAP NEXT →",
    ring: () => null,
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      collapsePanel('left');
      const observer = new MutationObserver(() => ftuxUpdateRing(2));
      const el = document.getElementById('tab-search');
      if (el) observer.observe(el, { attributes: true, attributeFilter: ['class'] });
      window._ftuxTabSearchWatcher = observer;
      const existingLoc = Object.keys(S.nodes).find(id => S.nodes[id].type === 'location');
      if (existingLoc && !ftuxDemoNodeB) {
        ftuxDemoNodeB = existingLoc;
        setTimeout(() => showFTUXStep(3), 1500);
      } else {
        ftuxWaitForNode('location', (id) => {
          ftuxDemoNodeB = id;
          setTimeout(() => ftuxAutoTypeDesc(ftuxDemoNodeB, "A crumbling apartment building in Mumbai. 1993. Monsoon season. Rain hammers the windows."), 500);
          setTimeout(() => showFTUXStep(3), 3500);
        });
      }
    }
  },
  {
    title: "Connect the two cards",
    body: "Hover a card to see its port dot. Drag from dot to dot to connect two cards.",
    action: "DRAG FROM DOT TO DOT TO CONNECT — OR TAP NEXT → IF ALREADY WIRED",
    ring: () => {
      const cards = [...document.querySelectorAll('.node-card')];
      if (cards.length >= 2) {
        const rects = cards.map(c => c.getBoundingClientRect());
        const x = Math.min(...rects.map(r=>r.left)) - 24;
        const y = Math.min(...rects.map(r=>r.top)) - 24;
        const x2 = Math.max(...rects.map(r=>r.right)) + 24;
        const y2 = Math.max(...rects.map(r=>r.bottom)) + 24;
        return { x, y, w: x2-x, h: y2-y };
      }
      return null;
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      setTimeout(() => ftuxPointAtPort(), 400);
      if (S.wires.length > 0) {
        hideFTUXArrow();
        document.querySelectorAll('.node-port.wiring-active').forEach(p => p.classList.remove('wiring-active'));
        setTimeout(() => showFTUXStep(4), 500);
      } else {
        ftuxWaitForWire(() => {
          hideFTUXArrow();
          document.querySelectorAll('.node-port.wiring-active').forEach(p => p.classList.remove('wiring-active'));
          setTimeout(() => showFTUXStep(4), 700);
        });
      }
    }
  },
  {
    title: "Fill in the details",
    body: "Double-click any card to open its settings. Fill in details for richer output.",
    action: "DOUBLE-CLICK A CARD TO OPEN ITS SETTINGS — OR TAP NEXT →",
    ring: () => {
      const n = ftuxDemoNodeA ? document.getElementById(ftuxDemoNodeA) : document.querySelector('.node-card');
      if (n) { const r = n.getBoundingClientRect(); return { x:r.left-8, y:r.top-8, w:r.width+16, h:r.height+16 }; }
      return null;
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      ftuxWaitForDblClick(() => {
        setTimeout(() => {
          const rp = document.getElementById('right-panel');
          if (rp) { const r = rp.getBoundingClientRect(); ftuxSetRing(r.left-4, r.top-4, r.width+8, r.height+8); }
          setTimeout(() => { document.getElementById('ftux-tip-next').style.display = ''; }, 1500);
        }, 500);
      });
    }
  },
  {
    title: "You're ready to tell your story",
    body: "Your canvas is ready. Add cards, connect them, fill in details, and hit generate.",
    action: null,
    ring: () => null,
    onEnter: () => {
      const btn = document.getElementById('ftux-tip-next');
      btn.textContent = 'START WRITING →';
      btn.style.display = '';
    }
  }
];

// FTUX RING & ARROW HELPERS
// ─────────────────────────────────────────────
function ftuxPointAtPort() {
  const el = ftuxDemoNodeA ? document.getElementById(ftuxDemoNodeA) : document.querySelector('.node-card');
  if (!el) return;
  document.querySelectorAll('.node-card').forEach(c => c.querySelectorAll('.node-port').forEach(p => p.classList.add('wiring-active')));

  let ftuxArrowRaf;
  function updateArrow() {
    const port = el.querySelector('.node-port.out');
    if (port) {
      const pr = port.getBoundingClientRect();
      const arrow = document.getElementById('ftux-arrow');
      if (arrow) {
        arrow.style.left = (pr.left + pr.width/2 - 4) + 'px';
        arrow.style.top  = (pr.top - 30) + 'px';
        arrow.classList.add('visible');
      }
    }
    // Only keep running while this FTUX step is active
    if (window._ftuxWireWatcher) {
      ftuxArrowRaf = requestAnimationFrame(updateArrow);
      window._ftuxArrowRaf = ftuxArrowRaf;
    } else {
      hideFTUXArrow();
    }
  }
  updateArrow();
}

let _ftuxRingRaf = null;
function hideFTUXArrow() {
  document.getElementById('ftux-arrow')?.classList.remove('visible');
  window._ftuxWireWatcher = false;
  if (window._ftuxArrowRaf) { cancelAnimationFrame(window._ftuxArrowRaf); window._ftuxArrowRaf = null; }
}
function ftuxSetRing(x, y, w, h) {
  const ring = document.getElementById('ftux-ring');
  if (!ring) return;
  ring.style.left = x+'px'; ring.style.top = y+'px';
  ring.style.width = w+'px'; ring.style.height = h+'px';
  ring.classList.add('visible');
}
function ftuxHideRing() {
  cancelAnimationFrame(_ftuxRingRaf);
  document.getElementById('ftux-ring')?.classList.remove('visible');
}
function ftuxUpdateRing(idx) {
  cancelAnimationFrame(_ftuxRingRaf);
  const step = FTUX_STEPS[idx];
  if (!step) return;

  function tick() {
    const t = step.ring();
    if (t) ftuxSetRing(t.x, t.y, t.w, t.h);
    else ftuxHideRing();
    // Keep updating while this step is active
    if (ftuxStep === idx) _ftuxRingRaf = requestAnimationFrame(tick);
  }
  tick();
}

function ftuxShowFixedOutput() {
  const output = document.getElementById('gen-output');
  if (!output) return;
  output.innerHTML = `<div style="font-family:'DM Mono',monospace;font-size:11px;line-height:2;color:rgba(255,255,255,0.75);padding:4px 0">
<div style="color:rgba(255,255,255,0.3);font-size:9px;letter-spacing:0.2em;margin-bottom:16px">SCENE SCRIPT — DEMO OUTPUT</div>
<div style="margin-bottom:10px"><strong style="color:white">INT. MUMBAI APARTMENT — NIGHT</strong></div>
<div style="margin-bottom:14px;color:rgba(255,255,255,0.45)">Rain. The kind that makes the city disappear.</div>
<div style="margin-bottom:14px">ARJUN sits at the window, motionless. He hasn't moved in an hour. Outside, the street floods quietly.</div>
<div style="margin-bottom:14px">He picks up his phone. Puts it down. Picks it up again.</div>
<div style="margin-bottom:14px;color:rgba(255,255,255,0.45)">He doesn't dial.</div>
<div>The rain says everything he can't.</div>
<div style="color:rgba(255,255,255,0.25);font-size:9px;letter-spacing:0.15em;margin-top:20px">— END SCENE —</div></div>`;
}

// ─────────────────────────────────────────────
// FTUX WAIT HELPERS
// ─────────────────────────────────────────────
function ftuxWaitForNode(type, cb) {
  window._ftuxNodeWatcher = (id) => {
    const node = S.nodes[id];
    if (node && node.type === type) { window._ftuxNodeWatcher = null; cb(id); }
  };
}
function ftuxWaitForWire(cb) { window._ftuxWireWatcher = cb; }
function ftuxWaitForDblClick(cb) { window._ftuxDblClickWatcher = cb; }
function ftuxWaitForGenerate(cb) { window._ftuxGenerateWatcher = cb; }
function ftuxWaitForModalClose(cb) { window._ftuxModalCloseWatcher = cb; }

function ftuxAutoTypeDesc(id, text) {
  const ta = document.getElementById('desc_' + id);
  if (!ta) return;
  ta.focus(); let i = 0;
  const iv = setInterval(() => {
    if (i >= text.length) { clearInterval(iv); ta.blur(); return; }
    ta.value += text[i++];
    ta.dispatchEvent(new Event('input'));
    ta.scrollTop = ta.scrollHeight;
  }, 22);
}

document.addEventListener('dblclick', e => {
  if (e.target.closest('.node-card') && window._ftuxDblClickWatcher) {
    const cb = window._ftuxDblClickWatcher; window._ftuxDblClickWatcher = null; cb();
  }
});

function ftuxNotify(event, payload) {
  if (event === 'node' && window._ftuxNodeWatcher) window._ftuxNodeWatcher(payload);
  if (event === 'wire' && window._ftuxWireWatcher) { const cb=window._ftuxWireWatcher; window._ftuxWireWatcher=null; cb(); }
  if (event === 'genOpen' && window._ftuxGenerateWatcher) { const cb=window._ftuxGenerateWatcher; window._ftuxGenerateWatcher=null; cb(); }
  if (event === 'genClose' && window._ftuxModalCloseWatcher) { const cb=window._ftuxModalCloseWatcher; window._ftuxModalCloseWatcher=null; cb(); }
}

// ─────────────────────────────────────────────
// FTUX SHOW / NEXT / END
// ─────────────────────────────────────────────
function startFTUXDemo() {
  if (window._ftuxTourSkipped) return; // don't restart if user skipped tour
  ftuxStep = 0; window._ftuxPanZoomFired = false;
  document.getElementById('ftux-tooltip').classList.add('active');
  document.getElementById('ftux-tip-box').style.display = 'block';
  showFTUXStep(0);
}

function placeCardAtBottom(card) {
  // Place card at bottom-center — only use bottom+left+transform, never top
  card.style.top       = '';
  card.style.right     = '';
  card.style.transform = 'translateX(-50%)';
  card.style.left      = '50%';
  const dock = document.getElementById('prompt-dock');
  const progress = 8, dockBar = 38;
  const bottomVal = dock && dock.classList.contains('expanded')
    ? dock.getBoundingClientRect().height + progress + 16
    : dockBar + progress + 16;
  card.style.bottom = bottomVal + 'px';
}

function positionCardAtAnchor(card, anchorRect, position) {
  const cw = 320, pad = 16;
  const vw = window.innerWidth, vh = window.innerHeight;

  // Clear ALL inline position properties first — no lingering bottom
  card.style.top       = '';
  card.style.bottom    = '';
  card.style.left      = '';
  card.style.right     = '';
  card.style.transform = '';
  // Force layout reflow to get natural height
  void card.offsetHeight;
  const ch = card.getBoundingClientRect().height;

  const dock = document.getElementById('prompt-dock');
  const dockTop = dock ? dock.getBoundingClientRect().top : vh - 60;
  const minTop = pad, maxTop = dockTop - ch - pad;

  let left, top;
  if (position === 'above') {
    left = anchorRect.left + anchorRect.width / 2 - cw / 2;
    top  = anchorRect.top - ch - pad;
  } else if (position === 'below') {
    left = anchorRect.left + anchorRect.width / 2 - cw / 2;
    top  = anchorRect.bottom + pad;
  } else if (position === 'left') {
    left = anchorRect.left - cw - pad;
    top  = anchorRect.top + anchorRect.height / 2 - ch / 2;
  } else { // right
    left = anchorRect.right + pad;
    top  = anchorRect.top + anchorRect.height / 2 - ch / 2;
  }

  left = Math.max(pad, Math.min(left, vw - cw - pad));
  top  = Math.max(minTop, Math.min(top, maxTop));

  // Set top+left only — bottom must stay empty
  card.style.left   = left + 'px';
  card.style.top    = top  + 'px';
  // Double-check bottom is empty (CSS no longer has bottom)
  card.style.bottom = '';
}

function showFTUXStep(idx) {
  ftuxStep = idx;
  const step = FTUX_STEPS[idx];
  if (!step) { endFTUX(); return; }
  hideFTUXArrow();

  // Update text content
  document.getElementById('ftux-tip-step').textContent = `${idx} / ${FTUX_STEPS.length - 1}`;
  document.getElementById('ftux-tip-title').textContent = step.title;
  document.getElementById('ftux-tip-body').textContent  = step.body;

  const actionEl = document.getElementById('ftux-tip-action');
  if (step.action) { actionEl.textContent = step.action; actionEl.classList.add('visible'); }
  else { actionEl.classList.remove('visible'); }

  document.getElementById('ftux-tip-dots').innerHTML =
    FTUX_STEPS.slice(1).map((_,i) => `<div class="ftux-dot ${i===idx-1?'active':''}"></div>`).join('');

  const nextBtn = document.getElementById('ftux-tip-next');
  nextBtn.textContent = idx === FTUX_STEPS.length-1 ? 'START →' : 'NEXT →';
  nextBtn.style.display = '';

  const backBtn = document.getElementById('ftux-tip-back');
  if (backBtn) backBtn.style.display = idx > 1 ? '' : 'none';

  // Always keep help-btn visible
  const helpBtn = document.getElementById('help-btn');
  if (helpBtn) { helpBtn.style.opacity = '1'; helpBtn.style.pointerEvents = 'all'; helpBtn.classList.add('ready'); }

  const tipBox = document.getElementById('ftux-tip-box');
  tipBox.style.display = 'block';
  tipBox.style.transition = 'none';
  tipBox.style.opacity = '0'; // hide while positioning

  // Panel/dock control (before positioning so layout settles)
  if (step._openPanel === 'left')  showPanel('left');
  if (step._openPanel === 'right') showPanel('right');
  if (step._openPanel === 'both')  { showPanel('left'); showPanel('right'); }
  if (step._closePanel === 'left')  collapsePanel('left');
  if (step._closePanel === 'right') collapsePanel('right');
  if (step._closePanel === 'both')  { collapsePanel('left'); collapsePanel('right'); }
  if (step._openDock && !S.dockOpen) toggleDock();
  if (step._closeDock && S.dockOpen) toggleDock();

  // No transitions during positioning — prevent flash and stretch
  tipBox.style.transition = 'none';
  tipBox.style.opacity = '0'; // hide while positioning

  step.onEnter?.();

  if (step._anchor) {
    const delay = (step._openPanel || step._openDock) ? 400 : 50;
    setTimeout(() => {
      const rect = step._anchor();
      if (rect) {
        positionCardAtAnchor(tipBox, rect, step._position || 'above');
      } else {
        placeCardAtBottom(tipBox);
      }
      tipBox.style.opacity = '1';
      ftuxUpdateRing(idx);
    }, delay);
  } else {
    placeCardAtBottom(tipBox);
    tipBox.style.opacity = '1';
    const ringDelay = step._openPanel ? 460 : 0;
    setTimeout(() => ftuxUpdateRing(idx), ringDelay);
  }
}

/** Clear FTUX event watchers so manual Next/Back always advances (user may complete actions early). */
function ftuxClearWatchersForManualNav() {
  if (window._ftuxTabSearchWatcher) { window._ftuxTabSearchWatcher.disconnect(); window._ftuxTabSearchWatcher = null; }
  window._ftuxNodeWatcher = null;
  window._ftuxWireWatcher = null;
  window._ftuxDblClickWatcher = null;
  window._ftuxGenerateWatcher = null;
  window._ftuxModalCloseWatcher = null;
  window._ftuxPanZoomWatcher = false;
  window._ftuxInterceptGenerate = false;
}

function ftuxBack() {
  if (ftuxStep <= 1) return;
  ftuxClearWatchersForManualNav();
  ftuxStep--;
  showFTUXStep(ftuxStep);
}

function ftuxNext() {
  ftuxClearWatchersForManualNav();
  ftuxStep++;
  if (ftuxStep >= FTUX_STEPS.length) { endFTUX(); return; }
  showFTUXStep(ftuxStep);
}

function ftuxSkipAll() {
  window._ftuxTourSkipped = true;
  ftuxClearHighlight();
  clearFtuxTimers();
  window._ftuxNodeWatcher = null; window._ftuxWireWatcher = null;
  window._ftuxDblClickWatcher = null; window._ftuxGenerateWatcher = null;
  window._ftuxModalCloseWatcher = null; window._ftuxPanZoomWatcher = false;
  window._ftuxInterceptGenerate = false;
  if (window._ftuxTabSearchWatcher) { window._ftuxTabSearchWatcher.disconnect(); window._ftuxTabSearchWatcher = null; }
  document.getElementById('ftux-tooltip').classList.remove('active');
  document.getElementById('ftux-tip-box').style.display = 'none';
  ftuxHideRing(); hideFTUXArrow();
  collapsePanel('left'); collapsePanel('right');
  if (S.dockOpen) toggleDock();
  // Fade out any demo nodes, then clear canvas, then show ready
  document.querySelectorAll('.node-card, .group-node').forEach(el => {
    el.style.transition = 'opacity 0.4s ease';
    el.style.opacity = '0';
  });
  setTimeout(() => {
    historyPaused = true;
    document.querySelectorAll('.node-card, .group-node').forEach(el => el.remove());
    S.nodes = {}; S.wires = []; S.groups = {};
    S.selected = null; S.selectedNodes = [];
    redrawWires();
    historyPaused = false;
    history.length = 0; historyIndex = -1;
    const ready = document.getElementById('ftux-ready');
    if (ready) { ready.classList.add('visible'); setTimeout(() => ready.classList.remove('visible'), 2000); }
    document.getElementById('help-btn')?.classList.add('ready');
  }, 450);
}

function endFTUX() {
  ftuxClearHighlight();
  document.getElementById('ftux-tooltip').classList.remove('active');
  document.getElementById('ftux-tip-box').style.display = 'none';
  ftuxHideRing(); hideFTUXArrow();
  if (S.dockOpen) toggleDock();
  setTimeout(() => {
    // Fade out demo nodes
    document.querySelectorAll('.node-card').forEach(el => {
      el.style.transition = 'opacity 0.5s ease';
      el.style.opacity = '0';
    });
    setTimeout(() => {
      // Pause history so deleteNode doesn't trigger undo snapshots
      historyPaused = true;
      // Remove all DOM nodes directly
      document.querySelectorAll('.node-card, .group-node').forEach(el => el.remove());
      // Clear state
      S.nodes = {}; S.wires = []; S.groups = {};
      S.selected = null; S.selectedNodes = [];
      redrawWires();
      historyPaused = false;
      // Clear undo history so fresh start
      history.length = 0; historyIndex = -1;
      collapsePanel('left'); collapsePanel('right');
      // Show "Canvas is ready" message
      const ready = document.getElementById('ftux-ready');
      if (ready) {
        ready.classList.add('visible');
        setTimeout(() => ready.classList.remove('visible'), 2400);
      }
      document.getElementById('help-btn')?.classList.add('ready');
    }, 550);
  }, 200);
}

// ─────────────────────────────────────────────
// FTUX INTRO
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// SETTINGS MODAL
// ─────────────────────────────────────────────
const API_PROVIDERS = [
  { id:'claude',  name:'Claude',  company:'Anthropic', color:'#f59e0b', placeholder:'sk-ant-api03-...' },
  { id:'openai',  name:'ChatGPT', company:'OpenAI',    color:'#10a37f', placeholder:'sk-...' },
  { id:'gemini',  name:'Gemini',  company:'Google',    color:'#4285f4', placeholder:'AIza...' },
  { id:'grok',    name:'Grok',    company:'xAI',       color:'#ffffff', placeholder:'xai-...' },
  { id:'mistral', name:'Mistral', company:'Mistral AI',color:'#ff7000', placeholder:'...' },
];

function openSettings() {
  const modal = document.getElementById('settings-modal');
  modal.style.display = 'flex';
  renderAPIProviders();
  // restore preferences
  const autosave = localStorage.getItem('se_pref_autosave') === 'true';
  const cb = document.getElementById('pref-autosave');
  if (cb) cb.checked = autosave;
  modal.addEventListener('click', e => { if (e.target === modal) closeSettings(); }, {once:true});
}
function closeSettings() {
  document.getElementById('settings-modal').style.display = 'none';
}
function renderAPIProviders() {
  const activeId = localStorage.getItem('se_active_api') || 'claude';
  const list = document.getElementById('api-providers-list');
  if (!list) return;
  list.innerHTML = '';
  API_PROVIDERS.forEach(p => {
    const key = localStorage.getItem(`se_api_${p.id}`) || '';
    const isActive = p.id === activeId;
    const div = document.createElement('div');
    div.style.cssText = `margin-bottom:12px;padding:14px 16px;border-radius:8px;border:1.5px solid ${isActive ? p.color : 'rgba(255,255,255,0.08)'};background:${isActive ? `rgba(${hexToRgb(p.color)},0.06)` : 'rgba(255,255,255,0.02)'};transition:border-color 0.2s,background 0.2s;`;
    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        <input type="radio" name="active-api" value="${p.id}" ${isActive?'checked':''} onchange="setActiveAPI('${p.id}')" style="accent-color:${p.color};width:14px;height:14px;cursor:pointer;">
        <div style="flex:1;">
          <span style="font-size:12px;font-weight:600;color:${isActive ? p.color : 'rgba(255,255,255,0.7)'};">${p.name}</span>
          <span style="font-size:10px;color:rgba(255,255,255,0.3);margin-left:8px;">${p.company}</span>
        </div>
        ${isActive ? `<span style="font-size:9px;letter-spacing:0.1em;color:${p.color};border:1px solid ${p.color};padding:2px 7px;border-radius:3px;">ACTIVE</span>` : ''}
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <input type="password" id="api-key-${p.id}" value="${key}" placeholder="${p.placeholder}" onchange="saveAPIKey('${p.id}',this.value)"
          style="flex:1;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:4px;padding:7px 10px;font-size:11px;color:rgba(255,255,255,0.7);font-family:'DM Mono',monospace;outline:none;">
        <button type="button" onclick="testAPIKey('${p.id}')" style="padding:7px 12px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);color:rgba(255,255,255,0.5);font-size:10px;cursor:pointer;border-radius:4px;letter-spacing:0.06em;white-space:nowrap;">TEST</button>
      </div>`;
    list.appendChild(div);
  });
}
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
function setActiveAPI(id) {
  localStorage.setItem('se_active_api', id);
  renderAPIProviders();
  notify(`Active API: ${API_PROVIDERS.find(p=>p.id===id)?.name}`);
}
function saveAPIKey(providerId, val) {
  localStorage.setItem(`se_api_${providerId}`, val.trim());
  notify('API key saved');
}

/** Use value from settings input if present so TEST works before blur. */
function syncAPIKeyFromInput(providerId) {
  const inp = document.getElementById('api-key-' + providerId);
  if (inp && inp.value.trim()) localStorage.setItem(`se_api_${providerId}`, inp.value.trim());
}

function getAPIKeyForTest(providerId) {
  syncAPIKeyFromInput(providerId);
  let k = (localStorage.getItem(`se_api_${providerId}`) || '').trim();
  if (providerId === 'claude' && !k) k = (localStorage.getItem('se_api_key') || API_KEY_DEFAULT || '').trim();
  return k;
}

/** One real request; throws Error with message on failure. */
async function runProviderConnectionTest(providerId, key) {
  if (!key) throw new Error('No API key');
  if (providerId === 'claude') {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 8,
        messages: [{ role: 'user', content: 'Reply with OK only.' }]
      })
    });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  if (providerId === 'openai') {
    const r = await fetch('https://api.openai.com/v1/models', { headers: { Authorization: `Bearer ${key}` } });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  if (providerId === 'gemini') {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'Say OK.' }] }] })
    });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  if (providerId === 'grok') {
    const r = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: GROK_MODEL,
        max_tokens: 8,
        messages: [{ role: 'user', content: 'Say OK.' }]
      })
    });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  if (providerId === 'mistral') {
    const r = await fetch('https://api.mistral.ai/v1/models', { headers: { Authorization: `Bearer ${key}` } });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  throw new Error('Unknown provider');
}

async function readApiErrorBody(r) {
  const t = await r.text();
  try {
    const j = JSON.parse(t);
    return j?.error?.message || j?.message || j?.error?.[0]?.message || (typeof j?.error === 'string' ? j.error : null) || t.slice(0, 200);
  } catch {
    return t.slice(0, 200) || `HTTP ${r.status}`;
  }
}

async function testAPIKey(providerId) {
  const key = getAPIKeyForTest(providerId);
  if (!key) { notify('Paste your API key first'); return; }
  const label = API_PROVIDERS.find(p => p.id === providerId)?.name || providerId;
  notify(`Testing ${label}…`);
  try {
    await runProviderConnectionTest(providerId, key);
    notify('✓ ' + label + ' OK');
  } catch (e) {
    const msg = e?.message || String(e);
    if (e instanceof TypeError || /failed to fetch|network/i.test(msg)) {
      notify('✗ Network/CORS — some APIs block browser calls; try Claude or use HTTPS localhost');
    } else {
      notify('✗ ' + msg.slice(0, 120));
    }
  }
}

async function testActiveAPI() {
  const activeId = localStorage.getItem('se_active_api') || 'claude';
  await testAPIKey(activeId);
}

async function testAllSavedAPIKeys() {
  const pre = document.getElementById('api-test-results');
  if (pre) {
    pre.style.display = 'block';
    pre.textContent = 'Running…';
  }
  const lines = [];
  for (const p of API_PROVIDERS) {
    const key = getAPIKeyForTest(p.id);
    if (!key) {
      lines.push(p.name + ': (no key)');
      continue;
    }
    try {
      await runProviderConnectionTest(p.id, key);
      lines.push(p.name + ': OK');
    } catch (e) {
      const msg = e?.message || String(e);
      const short = e instanceof TypeError || /failed to fetch|network/i.test(msg)
        ? 'Network/CORS'
        : msg.slice(0, 100);
      lines.push(p.name + ': ✗ ' + short);
    }
  }
  if (pre) pre.textContent = lines.join('\n');
  notify('Connection check finished — see results below');
}
function saveSettingsPref(key, val) {
  localStorage.setItem(`se_pref_${key}`, val);
}

// Override callAI to use selected provider
const _origCallAI = callAI;
window.callAI = async function(system, user, maxTokens = 1000) {
  const activeId = localStorage.getItem('se_active_api') || 'claude';
  const key = (localStorage.getItem(`se_api_${activeId}`) || '').trim();

  if (activeId === 'claude') {
    return await _origCallAI(system, user, maxTokens);
  }

  if (!key) {
    notify('Add an API key in Settings for the active provider.');
    throw new Error('Missing API key');
  }

  showProgress();
  try {
    if (activeId === 'openai') {
      const r = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          max_tokens: maxTokens,
          messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
        })
      });
      if (!r.ok) throw new Error(await readApiErrorBody(r));
      const d = await r.json();
      const out = d.choices?.[0]?.message?.content;
      if (!out) throw new Error('Empty response from OpenAI');
      return out;
    }
    if (activeId === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(key)}`;
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: `${system}\n\n${user}` }] }] })
      });
      if (!r.ok) throw new Error(await readApiErrorBody(r));
      const d = await r.json();
      const out = d.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!out) throw new Error(d?.promptFeedback?.blockReason ? `Gemini blocked: ${d.promptFeedback.blockReason}` : 'Empty response from Gemini');
      return out;
    }
    if (activeId === 'grok') {
      const r = await fetch('https://api.x.ai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: GROK_MODEL,
          max_tokens: maxTokens,
          messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
        })
      });
      if (!r.ok) throw new Error(await readApiErrorBody(r));
      const d = await r.json();
      const out = d.choices?.[0]?.message?.content;
      if (!out) throw new Error('Empty response from Grok');
      return out;
    }
    if (activeId === 'mistral') {
      const r = await fetch('https://api.mistral.ai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: MISTRAL_MODEL,
          max_tokens: maxTokens,
          messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
        })
      });
      if (!r.ok) throw new Error(await readApiErrorBody(r));
      const d = await r.json();
      const out = d.choices?.[0]?.message?.content;
      if (!out) throw new Error('Empty response from Mistral');
      return out;
    }
    return await _origCallAI(system, user, maxTokens);
  } catch (e) {
    const msg = e?.message || String(e);
    if (msg.toLowerCase().includes('failed to fetch') || msg.toLowerCase().includes('networkerror') || e instanceof TypeError) {
      notify('Internet issue, CORS block, or API unreachable from this browser.');
    } else {
      notify('Error: ' + msg.slice(0, 200));
    }
    throw e;
  } finally {
    hideProgress();
  }
};

// ─────────────────────────────────────────────
// HELP MODAL
// ─────────────────────────────────────────────
const SHORTCUT_LIST = [
  ['Space',        'Open command bar'],
  ['Tab',          'Node search (iris opens from grid)'],
  ['[',            'Toggle left panel'],
  [']',            'Toggle right panel'],
  ['\\',           'Toggle both panels'],
  ['D',            'Toggle Director\'s Prompt dock'],
  ['G',            'Open generate modal'],
  ['Ctrl+G',       'Group selected cards'],
  ['Ctrl+C',       'Copy selected node'],
  ['Ctrl+V',       'Paste node'],
  ['Ctrl+Z',       'Undo'],
  ['Ctrl+Y',       'Redo'],
  ['Ctrl+F',       'Frame all cards on canvas'],
  ['Del / Bksp',   'Delete selected node or group'],
  ['Enter',        'Refresh selected output node'],
  ['Esc',          'Close all panels / cancel'],
  ['?',            'Open this help panel'],
  ['Scroll',       'Zoom in / out on canvas'],
  ['Drag canvas',  'Pan around'],
  ['Shift+click',  'Multi-select cards'],
  ['Shift+drag',   'Lasso multi-select'],
  ['Dbl-click card','Open full config in right panel'],
];

function openHelp() {
  const modal = document.getElementById('help-modal');
  modal.style.display = 'flex';
  // Render shortcuts
  const list = document.getElementById('help-shortcuts-list');
  if (list) {
    list.innerHTML = SHORTCUT_LIST.map(([k,v]) =>
      `<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
        <span style="color:rgba(255,255,255,0.65);font-family:'DM Mono',monospace;font-size:10px;background:rgba(255,255,255,0.06);padding:2px 8px;border-radius:3px;border:1px solid rgba(255,255,255,0.1);">${k}</span>
        <span style="color:rgba(255,255,255,0.38);font-size:11px;">${v}</span>
      </div>`
    ).join('');
  }
  modal.addEventListener('click', e => { if (e.target === modal) closeHelp(); }, {once:true});
}
function closeHelp() {
  document.getElementById('help-modal').style.display = 'none';
}
function replayFTUXTour() {
  window._ftuxTourSkipped = false;
  ftuxStep = 1; // skip intro, start tour
  startFTUXDemo();
}

// ─────────────────────────────────────────────
// ? BUTTON — open help modal
// ─────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === '?' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    openHelp();
  }
});

// ─────────────────────────────────────────────
// NEW FTUX STEPS (appended after existing steps)
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// FTUX HIGHLIGHT HELPERS
// ─────────────────────────────────────────────
let _ftuxHighlightEl = null;

function ftuxHighlight(el) {
  ftuxClearHighlight();
  if (!el) return;
  _ftuxHighlightEl = el;
  el.classList.add('ftux-highlight');
}
function ftuxClearHighlight() {
  if (_ftuxHighlightEl) { _ftuxHighlightEl.classList.remove('ftux-highlight'); _ftuxHighlightEl = null; }
  document.querySelectorAll('.ftux-highlight').forEach(e => e.classList.remove('ftux-highlight'));
}

// ─────────────────────────────────────────────
// FTUX CARD POSITIONING
// ─────────────────────────────────────────────
// positionFTUXCard replaced by positionCardAtAnchor above

// ─────────────────────────────────────────────
// FTUX EXTRA STEPS
// Order: left-panel → right-panel → output-nodes → api-key → help-btn → directors-prompt
// ─────────────────────────────────────────────
const FTUX_EXTRA_STEPS = [
  {
    id: 'left-panel',
    title: "[ Card Library",
    body: "Click [ to browse cards. Single-click to add. Drag to place.",
    action: "EXPLORE THE LIBRARY — OR TAP NEXT →",
    position: 'right',
    openPanel: 'left',
    closePanel: 'right',
    closeDock: true,
    anchor: () => {
      const el = document.getElementById('left-panel');
      return el && S.leftVisible ? el.getBoundingClientRect() : null;
    },
    onEnterExtra: () => {
      setTimeout(() => ftuxHighlight(document.getElementById('left-panel')), 450);
    },
  },
  {
    id: 'right-panel',
    title: "] Config · Script · Room",
    body: "Double-click any card to edit it here. Room sets your story seed.",
    action: "OPEN ] WHEN READY — OR TAP NEXT →",
    position: 'left',
    openPanel: 'right',
    closePanel: 'left',
    anchor: () => {
      const el = document.getElementById('right-panel');
      return el && S.rightVisible ? el.getBoundingClientRect() : null;
    },
    onEnterExtra: () => {
      setTimeout(() => ftuxHighlight(document.getElementById('right-panel')), 450);
    },
  },
  {
    id: 'output-nodes',
    title: "Story Preview node",
    body: "Scroll down in the library to Beat. Place a Preview node at the end of your chain, configure it, hit Generate.",
    action: "FIND PREVIEW IN THE LIBRARY — OR TAP NEXT →",
    position: 'right',
    openPanel: 'left',
    closePanel: 'right',
    anchor: () => {
      const el = document.getElementById('left-panel');
      return el && S.leftVisible ? el.getBoundingClientRect() : null;
    },
    onEnterExtra: () => {
      setTimeout(() => {
        // Scroll Beat section into view
        const items = document.querySelectorAll('.lib-item');
        let previewItem = null;
        items.forEach(el => { if (el.textContent.trim().toLowerCase().includes('preview')) previewItem = el; });
        if (previewItem) {
          previewItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => ftuxHighlight(previewItem), 400);
        } else {
          // Scroll to bottom of lib
          const panel = document.getElementById('left-panel');
          if (panel) panel.scrollTop = panel.scrollHeight;
          ftuxHighlight(document.getElementById('left-panel'));
        }
      }, 500);
    },
  },
  {
    id: 'api-key',
    title: "API Key",
    body: "Click the settings icon above to add your Claude, GPT, Gemini, Grok or Mistral key.",
    action: "ADD A KEY IN SETTINGS — OR TAP NEXT →",
    position: 'below',
    openPanel: null,
    closePanel: 'both',
    anchor: () => {
      const found = document.querySelector('.spine-btn[title*="Settings"]') || document.querySelector('.spine-btn[title*="preferences"]');
      return found ? found.getBoundingClientRect() : null;
    },
    onEnterExtra: () => {
      const found = document.querySelector('.spine-btn[title*="Settings"]') || document.querySelector('.spine-btn[title*="preferences"]');
      ftuxHighlight(found);
    },
  },
  {
    id: 'help-btn-step',
    title: "? Help is always here",
    body: "Tap ? for shortcuts and to replay this tour anytime.",
    action: "OPEN HELP ANYTIME — OR TAP NEXT →",
    position: 'above',
    openPanel: null,
    closePanel: 'both',
    anchor: () => {
      const el = document.getElementById('help-btn');
      // Ensure help-btn is visible during FTUX
      if (el) el.style.opacity = '1';
      if (el) el.style.pointerEvents = 'all';
      return el ? el.getBoundingClientRect() : null;
    },
    onEnterExtra: () => {
      const el = document.getElementById('help-btn');
      if (el) { el.style.opacity = '1'; el.style.pointerEvents = 'all'; }
      ftuxHighlight(el);
    },
  },
  {
    id: 'directors-prompt',
    title: "Director's Prompt",
    body: "Type a story idea here. It builds all your cards automatically.",
    action: "TRY THE PROMPT DOCK — OR TAP NEXT →",
    position: 'above',
    openPanel: null,
    closePanel: 'both',
    openDock: true,
    anchor: () => {
      const el = document.getElementById('prompt-dock');
      return el ? el.getBoundingClientRect() : null;
    },
    onEnterExtra: () => {
      if (!S.dockOpen) toggleDock();
      setTimeout(() => ftuxHighlight(document.getElementById('prompt-dock')), 380);
    },
  },
];

// Inject extra steps before the final "You're ready" step
(function injectExtraFTUXSteps() {
  const extras = FTUX_EXTRA_STEPS.map(s => ({
    title: s.title,
    body: s.body,
    action: s.action || null,
    ring: () => null,
    _anchor: s.anchor,
    _position: s.position,
    _openPanel: s.openPanel,
    _closePanel: s.closePanel,
    _openDock: s.openDock,
    _closeDock: s.closeDock,
    onEnter: function() {
      ftuxClearHighlight();
      const btn = document.getElementById('ftux-tip-next');
      btn.textContent = 'NEXT →';
      btn.style.display = '';
      s.onEnterExtra?.();
    },
  }));

  // Generate step is always the last step before "You're ready"
  const generateStep = {
    title: "Generate your story",
    body: "Click Generate to write a scene from your cards.",
    action: "CLICK GENERATE TO WRITE THE SCENE — OR TAP NEXT →",
    ring: () => {
      const btn = [...document.querySelectorAll('.spine-btn')].pop();
      if (btn) { const r = btn.getBoundingClientRect(); return { x:r.left-8, y:r.top-8, w:r.width+16, h:r.height+16 }; }
      return null;
    },
    onEnter: () => {
      ftuxClearHighlight();
      document.getElementById('ftux-tip-next').style.display = '';
      collapsePanel('right');
      window._ftuxInterceptGenerate = true;
      ftuxWaitForGenerate(() => {
        setTimeout(() => {
          ftuxShowFixedOutput();
          ftuxWaitForModalClose(() => {
            window._ftuxInterceptGenerate = false;
            setTimeout(() => ftuxNext(), 400);
          });
        }, 200);
      });
    }
  };

  // Order: extras (panels/api/help/dock) → generate → You're ready
  FTUX_STEPS.splice(FTUX_STEPS.length - 1, 0, ...extras, generateStep);

  const last = FTUX_STEPS[FTUX_STEPS.length - 1];
  last.onEnter = () => {
    ftuxClearHighlight();
    const btn = document.getElementById('ftux-tip-next');
    btn.textContent = 'START WRITING →';
    btn.style.display = '';
  };
})();

function initFTUX() { startFTUXIntro(); }

function replayFTUX() {
  window._ftuxTourSkipped = false;
  clearFtuxTimers(); cancelAnimationFrame(ftuxBgRaf);
  window._ftuxNodeWatcher = null; window._ftuxWireWatcher = null;
  window._ftuxDblClickWatcher = null; window._ftuxGenerateWatcher = null;
  window._ftuxModalCloseWatcher = null; window._ftuxPanZoomWatcher = false;
  window._ftuxInterceptGenerate = false;
  ftuxDemoNodeA = null; ftuxDemoNodeB = null;
  ftuxStep = 0; window._ftuxPanZoomFired = false;
  document.getElementById('ftux-tooltip').classList.remove('active');
  document.getElementById('ftux-ready')?.classList.remove('visible');
  ftuxHideRing(); hideFTUXArrow();
  const wrap = document.getElementById('ftux-sentence');
  if (wrap) wrap.innerHTML = '';
  startFTUXIntro();
}

let ftuxIntroTimers = [];
function ftuxTimer(fn, ms) { const t = setTimeout(fn, ms); ftuxIntroTimers.push(t); return t; }
function clearFtuxTimers() { ftuxIntroTimers.forEach(clearTimeout); ftuxIntroTimers = []; }

function skipFTUXIntro() {
  // Skip text animation only — FTUX demo tour still runs after
  clearFtuxTimers();
  cancelAnimationFrame(ftuxBgRaf);
  cancelAnimationFrame(ftuxBloomRaf);
  ftuxSentenceState = null;
  document.getElementById('ftux-skip').classList.remove('visible');
  revealCanvas(); // revealCanvas always starts FTUX demo
}

function revealCanvas() {
  const intro = document.getElementById('ftux-intro');
  intro.classList.add('exit');
  document.getElementById('app').classList.add('visible');
  setTimeout(() => document.getElementById('bg-canvas')?.classList.add('visible'), 100);
  document.getElementById('left-trigger')?.classList.remove('intro-hidden');
  document.getElementById('right-trigger')?.classList.remove('intro-hidden');
  setTimeout(() => {
    intro.classList.add('hidden');
    ['left','right'].forEach(side => {
      const panel = document.getElementById(side+'-panel');
      if (side==='left') S.leftVisible=true; else S.rightVisible=true;
      panel?.classList.add('open');
    });
    updateGridClass();
    // Always start FTUX demo after intro — skip intro ≠ skip tour
    setTimeout(() => startFTUXDemo(), 800);
  }, 900);
}

async function startFTUXIntro() {
  document.getElementById('app').classList.remove('visible');
  // Hide edge strips during intro
  document.getElementById('left-trigger')?.classList.add('intro-hidden');
  document.getElementById('right-trigger')?.classList.add('intro-hidden');
  const intro = document.getElementById('ftux-intro');
  intro.classList.remove('exit','hidden');
  intro.style.opacity = ''; intro.style.transform = '';
  document.getElementById('ftux-skip').classList.add('visible');

  // Size both canvases once — resizing mid-animation causes flash
  const cvs = document.getElementById('ftux-canvas');
  cvs.width = window.innerWidth; cvs.height = window.innerHeight;
  const bloom = document.getElementById('ftux-bloom');
  if (bloom) {
    bloom.width  = window.innerWidth;
    bloom.height = window.innerHeight;
    bloom.style.width  = window.innerWidth  + 'px';
    bloom.style.height = window.innerHeight + 'px';
  }

  ftuxBgT = 0; cancelAnimationFrame(ftuxBgRaf); animateFTUXBg();
  const wrap = document.getElementById('ftux-sentence');
  if (wrap) wrap.innerHTML = '';
  await new Promise(r => { const t=setTimeout(r,1200); ftuxIntroTimers.push(t); });
  for (const sentence of FTUX_SENTENCES) {
    if (document.getElementById('ftux-intro')?.classList.contains('hidden')) break;
    await new Promise(r => { const t=setTimeout(async()=>{await playFTUXSentence(sentence);r();},0); ftuxIntroTimers.push(t); });
    await new Promise(r => { const t=setTimeout(r,400); ftuxIntroTimers.push(t); });
  }
  await new Promise(r => { const t=setTimeout(r,600); ftuxIntroTimers.push(t); });
  cancelAnimationFrame(ftuxBgRaf);
  document.getElementById('ftux-skip').classList.remove('visible');
  revealCanvas();
}

// ── UNIFIED INTRO RENDERER — one loop, no flash ──
let ftuxBloomRaf = null; // unused but kept for compat
let ftuxSentenceState = null;

function clearBloomCanvas() { ftuxSentenceState = null; }

function startBloomCanvas(sentence, totalInMs, holdMs, fadeMs) {
  const bloom = document.getElementById('ftux-bloom');
  if (!bloom) return;
  const dpr = 1;
  const W = bloom.width, H = bloom.height;
  const ctx = bloom.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cx = W/2, cy = H/2;
  const fontSize = Math.min(52, Math.max(28, W * 0.045));
  const lineH = fontSize * 1.35;
  const fontStr = `700 ${fontSize}px 'Syne', sans-serif`;
  ctx.font = fontStr; ctx.textBaseline = 'middle';
  const maxLineW = W * 0.7, spaceW = ctx.measureText(' ').width;
  const words = sentence.split(' ');
  const lines = []; let cur = [], curW = 0;
  words.forEach(word => {
    const ww = ctx.measureText(word).width;
    if (cur.length > 0 && curW + spaceW + ww > maxLineW) { lines.push(cur); cur=[word]; curW=ww; }
    else { cur.push(word); curW += (cur.length>1?spaceW:0)+ww; }
  });
  if (cur.length) lines.push(cur);
  const totalH = lines.length * lineH, startY = cy - totalH/2 + lineH/2;
  const wordPositions = []; let gi = 0;
  lines.forEach((line,li) => {
    const lineW = line.reduce((a,w,i)=>a+ctx.measureText(w).width+(i>0?spaceW:0),0);
    let x = cx - lineW/2; const y = startY + li*lineH;
    line.forEach(word => { wordPositions.push({text:word,x,y,idx:gi++}); x+=ctx.measureText(word).width+spaceW; });
  });
  let ax0=Infinity,ax1=-Infinity;
  wordPositions.forEach(({text,x})=>{ax0=Math.min(ax0,x);ax1=Math.max(ax1,x+ctx.measureText(text).width);});
  ftuxSentenceState = { wordPositions, fontStr, fontSize, sentW:ax1-ax0, sentCx:ax0+(ax1-ax0)/2, startT:performance.now(), totalIn:totalInMs, hold:holdMs, fadeOut:fadeMs, W, H, dpr };
}

function animateFTUXBg() {
  // ── Background ──
  const cvs = document.getElementById('ftux-canvas');
  const ctx = cvs.getContext('2d');
  ftuxBgT += 0.0015; const t = ftuxBgT;
  const W = cvs.width, H = cvs.height;
  ctx.clearRect(0,0,W,H);
  const zones = [
    {x:-0.05+0.05*Math.sin(t*0.31),y:-0.05+0.05*Math.cos(t*0.27),r:0.7, a:0.38+0.06*Math.sin(t*0.4), rgb:'59,130,246'},
    {x:1.05+0.04*Math.cos(t*0.23), y:1.05+0.04*Math.sin(t*0.29), r:0.65,a:0.3+0.05*Math.cos(t*0.35),  rgb:'245,158,11'},
    {x:1.0+0.04*Math.sin(t*0.19),  y:-0.02+0.04*Math.cos(t*0.22),r:0.55,a:0.2+0.04*Math.sin(t*0.28),  rgb:'167,139,250'},
  ];
  zones.forEach(z=>{
    const g=ctx.createRadialGradient(W*z.x,H*z.y,0,W*z.x,H*z.y,W*z.r);
    g.addColorStop(0,`rgba(${z.rgb},${z.a})`);g.addColorStop(0.5,`rgba(${z.rgb},${z.a*0.3})`);g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  });
  const img=ctx.getImageData(0,0,W,H);const dd=img.data;
  for(let i=0;i<dd.length;i+=6){const n=(Math.random()-0.5)*7;dd[i]+=n;dd[i+1]+=n;dd[i+2]+=n;}
  ctx.putImageData(img,0,0);
  const STEP=28;
  ctx.strokeStyle='rgba(255,255,255,0.009)';ctx.lineWidth=1;ctx.beginPath();
  for(let x=STEP/2;x<W;x+=STEP){ctx.moveTo(Math.round(x)+.5,0);ctx.lineTo(Math.round(x)+.5,H);}
  for(let y=STEP/2;y<H;y+=STEP){ctx.moveTo(0,Math.round(y)+.5);ctx.lineTo(W,Math.round(y)+.5);}
  ctx.stroke();
  const mx=S.mouseX,my=S.mouseY,mR=160;
  for(let x=STEP/2;x<W;x+=STEP)for(let y=STEP/2;y<H;y+=STEP){
    const dx=x-mx,dy=y-my,prox=Math.max(0,1-Math.sqrt(dx*dx+dy*dy)/mR);
    ctx.beginPath();ctx.arc(x,y,0.7+prox*0.55,0,Math.PI*2);
    ctx.fillStyle=`rgba(255,255,255,${0.11+prox*0.13})`;ctx.fill();
  }

  // ── Text bloom — drawn on bloom canvas inside same RAF tick ──
  const bloom = document.getElementById('ftux-bloom');
  if (bloom) {
    const bctx = bloom.getContext('2d');
    if (ftuxSentenceState) {
      const s = ftuxSentenceState;
      bctx.setTransform(1,0,0,1,0,0);
      bctx.clearRect(0,0,s.W,s.H);
      const elapsed = performance.now() - s.startT;
      const wordDelay = 160;
      let gA;
      if (elapsed < s.totalIn) gA = Math.pow(elapsed/s.totalIn, 0.5);
      else if (elapsed < s.totalIn+s.hold) gA = 1;
      else gA = 1-(elapsed-s.totalIn-s.hold)/s.fadeOut;
      gA = Math.max(0,Math.min(1,gA));
      const shimmerX = s.sentCx - s.sentW/2 + s.sentW*((elapsed%8000)/8000);
      s.wordPositions.forEach(({text,x,y,idx})=>{
        const wFade=Math.max(0,Math.min(1,(elapsed-idx*wordDelay)/500));
        const wA=gA*wFade; if(wA<=0)return;
        bctx.font=s.fontStr; bctx.textBaseline='middle';
        const ty=y+(1-wFade)*14, wordW=bctx.measureText(text).width, wordCx=x+wordW/2;
        const edgeness=Math.min(1,Math.abs(wordCx-s.sentCx)/(s.sentW*0.5));
        const blurR=edgeness*s.fontSize*0.072; // was 0.09, 20% less
        const shimmerBoost=Math.max(0,1-Math.abs(wordCx-shimmerX)/(s.sentW*0.25))*0.18*gA;
        if(blurR<1){
          bctx.save();bctx.filter='none';bctx.globalAlpha=wA+shimmerBoost;bctx.fillStyle='#fff';bctx.fillText(text,x,ty);bctx.restore();
        } else {
          bctx.save();bctx.filter=`blur(${blurR*1.44}px)`;bctx.globalAlpha=wA*0.4;bctx.fillStyle='#fff';bctx.fillText(text,x,ty);bctx.restore();
          bctx.save();bctx.filter=`blur(${blurR*0.8}px)`;bctx.globalAlpha=(wA*(1-edgeness*0.4))+shimmerBoost;bctx.fillStyle='#fff';bctx.fillText(text,x,ty);bctx.restore();
        }
      });
      if (elapsed > s.totalIn+s.hold+s.fadeOut+200) ftuxSentenceState = null;
    } else {
      bctx.clearRect(0,0,bloom.width,bloom.height);
    }
  }

  ftuxBgRaf = requestAnimationFrame(animateFTUXBg);
}


function playFTUXSentence(sentence) {
  return new Promise(resolve => {
    const wordDelay = 90;  // was 160 — 40% faster
    const words = sentence.split(' ');
    const totalIn = words.length * wordDelay + 500;
    const holdDuration = 1800; // was 3000
    const fadeOut = 500;       // was 700

    startBloomCanvas(sentence, totalIn, holdDuration, fadeOut);
    setTimeout(resolve, totalIn + holdDuration + fadeOut + 100);
  });
}

// ─────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────
// Clear stale state on fresh load
window._ftuxSkipped = false;
localStorage.removeItem('se_ftux_done'); // remove any old ftux state flags

buildLib();
initCanvas();
initPanelAutoCollapse();
applyTransform();
initApiKeyInput();
initFTUX();