# How to Run the Portfolio

## Start Development Server

```bash
npm run dev
```

The server will start on **http://localhost:5173**

Open this URL in your browser to see the portfolio.

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Troubleshooting

If port 5173 is already in use:
1. Kill the process: `lsof -ti:5173 | xargs kill -9`
2. Or use a different port: `npm run dev -- --port 3000`

