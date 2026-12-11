---
name: data-analysis
description: Analyse data from CSV, Excel, JSON or logs - clean it, find answers, totals and trends, make clear charts and explain what it means. Use when the user shares a data file or asks questions like "which is the most...", "what's the trend", "make a chart of", "summarise this spreadsheet".
---

# Analyse data

## Steps

1. **Look before you calculate.** Load the file (pandas: `pd.read_csv`,
   `pd.read_excel`) and show: number of rows/columns, column names and
   types, first rows, missing values, obvious junk (header rows in the
   middle, totals rows, mixed units, dates as text).
2. **Restate the question** as something measurable ("average sales per
   month in 2025", not "how are sales").
3. **Clean, and say what you cleaned:** fix types, parse dates, trim
   spaces, remove duplicates, decide what to do with missing values. Never
   silently drop rows; report how many.
4. **Answer the question** with the simplest method: group-by, counts,
   sums, averages, medians (better than averages when there are outliers),
   percent changes.
5. **Chart it** when a chart helps (matplotlib/plotly):
   - line = change over time, bar = compare categories, scatter = two
     numbers related?, histogram = spread.
   - Title that states the finding, labelled axes with units, no 3D, no pie
     with many slices.
   - Save as PNG (or HTML for interactive) and show it.
6. **Explain** in plain words: the answer first, 2–4 key findings with
   numbers, and any doubts (small sample, missing data, odd values).

## Rules

- Don't change the user's original file; write results to a new file.
- Double-check surprising numbers by computing them a second way.
- Correlation is not cause; say so when it matters.
