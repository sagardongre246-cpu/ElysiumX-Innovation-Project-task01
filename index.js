 const quotes = [
      "Code is like humor. When you have to explain it, it’s bad.",
      "First, solve the problem. Then, write the code.",
      "Experience is the name everyone gives to their mistakes.",
      "Java is to JavaScript what car is to carpet.",
      "Simplicity is the soul of efficiency.",
      "Knowledge is power, but enthusiasm pulls the switch."
    ];

    function showQuote() {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      document.getElementById("quote").innerText = quotes[randomIndex];
    }
