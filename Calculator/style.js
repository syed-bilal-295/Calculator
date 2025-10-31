 let memory = 0;

    function appendValue(value) {
      document.getElementById("display").value += value;
    }

    function clearDisplay() {
      document.getElementById("display").value = "";
    }

    function calculate() {
      try {
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
      } catch (error) {
        document.getElementById("display").value = "Error";
      }
    }

    function squareRoot() {
      let value = parseFloat(document.getElementById("display").value);
      if (value >= 0) {
        document.getElementById("display").value = Math.sqrt(value);
      } else {
        document.getElementById("display").value = "Error";
      }
    }

    function percentage() {
      let value = parseFloat(document.getElementById("display").value);
      document.getElementById("display").value = value / 100;
    }

    // Memory Functions
    function memoryAdd() {
      memory += parseFloat(document.getElementById("display").value) || 0;
    }

    function memorySubtract() {
      memory -= parseFloat(document.getElementById("display").value) || 0;
    }

    function memoryRecall() {
      document.getElementById("display").value = memory;
    }

    function memoryClear() {
      memory = 0;
    }