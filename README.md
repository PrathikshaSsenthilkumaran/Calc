# Ex.06 Design of a Standard Calculator
## Date:

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html
<html>
<head>
  <title>My Calculator</title>
  <link rel="stylesheet" href="calc.css">
</head>
<body>
  <h1>prathiksha.S-(26002593)</h1>

  <div class="parent">
    <h2>MY CALCULATOR</h2>
    
<input type="text" id="display" readonly>

<br><br>

<button onclick="Append('1')">1</button>
<button onclick="Append('2')">2</button>
<button onclick="Append('3')">3</button>
<button onclick="Append('+')">+</button>

<br>

<button onclick="Append('4')">4</button>
<button onclick="Append('5')">5</button>
<button onclick="Append('6')">6</button>
<button onclick="Append('-')">-</button>

<br>

<button onclick="Append('7')">7</button>
<button onclick="Append('8')">8</button>
<button onclick="Append('9')">9</button>
<button onclick="Append('*')">*</button>

<br>

<button onclick="Append('0')">0</button>
<button onclick="Append('.')">.</button>
<button onclick="Result()">=</button>
<button onclick="Append('/')">/</button>

<br>

<button class="special" onclick="Clear()">AC</button>
<button class="special" onclick="Del()">DEL</button>

</div>

</body>
</html>
```

calc.js
<html>
<head>
<title>Interactivity</title>

<script>
function Append(x)
{
    document.getElementById('t1').value+=x;
}

function Result()
{
    var expr=document.getElementById('t1').value;
    document.getElementById('t1').value=eval(expr);
}

function AC()
{
    document.getElementById('t1').value='';
}
function Delete()
{
    var x = document.getElementById('t1').value;
    document.getElementById('t1').value = x.slice(0, -1);
}
</script>
```
calc.css
calc.css
body {
  background:pink;
  font-family: "Segoe UI", Arial, sans-serif;
  text-align: center;
  margin:0;
  padding:30px;
  
}

parent {
  width: 280px;
  margin: 100px auto;
  padding: 20px;
  background:white;
  border:4px solid;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
}


#t1 {
  width: 100%;
  height: 50px;
  font-size: 24px;
  text-align: right;
  padding: 5px 10px;
  border: 2px solid ;
  border-radius: 10px;
}

button {
  width: 55px;
  height: 55px;
  margin: 8px;
  font-size: 20px;
  border: none;
  border-radius: 12px;
  background:goldenrod;
  color: white;
  cursor: pointer;
}

button:hover {
  background:pink;
}

button:active {
  transform: scale(0.92);
}

.special {
  background:black;
}



.special:hover {
  background:black;
}

h1 {
  color: violet;
}
```





## OUTPUT: 
Screenshot (77).png

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
