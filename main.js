document.getElementById('loadData').addEventListener('click', function() {
    fetch('result.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            displayData(data);
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        });
});

function displayData(data) {
    const outputDiv = document.getElementById('dataOutput');
    outputDiv.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
}

# .github/workflows/ci.yml
name: CI

on:
  push:
    branches:
      - main

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v2

      - name: Set up Python
        uses: actions/setup-python@v2
        with:
          python-version: '3.11'

      - name: Install dependencies
        run: |
          pip install pandas

      - name: Run ruff
        run: |
          pip install ruff
          ruff .

      - name: Execute Python script
        run: |
          python execute.py

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./result.json

### Notes:
1. **Python Script**: The `execute.py` script reads from `data.csv`, processes the data, and writes the result to `result.json`. Error handling is included to catch any exceptions.
2. **CSV File**: The `data.csv` file is structured to match the expected format from `data.xlsx`.
3. **HTML/CSS/JS**: The web application is built using Bootstrap for styling and includes a button to load the processed data from `result.json`.
4. **GitHub Actions**: The CI workflow checks out the code, sets up Python, runs `ruff` for linting, executes the Python script, and deploys the result to GitHub Pages.
5. **Accessibility**: The application uses semantic HTML and includes proper error handling in JavaScript.

This project is ready to be committed to a GitHub repository, and it meets all the specified requirements.