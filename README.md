# Ex.06 Design of a Standard Calculator
## Date:08/12/2026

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
<html>
    <head>
        <title>MY Calculator</title>
        <script src="calc.js"></script>
        <link rel="stylesheet" href="calc.css">
    </head>
    <body align="center">
        <nav>
            prathiksha s(26002593)
        </nav>
       <div class="calculate">
            <h1>Calculator</h1>
            <input type="text" id="t1" disabled>
            <br><br>
            <div class="cal-row">
                <div class="row1">
                    <button onclick="calculate(1)">1</button>
                    <button onclick="calculate(2)">2</button>
                    <button onclick="calculate(3)">3</button>
                    <button onclick="calculate('+')">+</button>
                </div>
                <div class="row2">                                      
                                
                    <button onclick="calculate(4)">4</button>
                    <button onclick="calculate(5)">5</button>
                    <button onclick="calculate(6)">6</button>
                    <button onclick="calculate('-')">-</button>
                </div>
                <div class="row3">
               
                    <button onclick="calculate(7)">7</button>
                    <button onclick="calculate(8)">8</button>
                    <button onclick="calculate(9)">9</button>
                    <button onclick="calculate('*')">*</button>
                </div>
                <div class="row4">
                    <button onclick="AC()">AC</button>
                    <button onclick="calculate(0)">0</button>
                    <button onclick="Result('=')">=</button>
                    <button onclick="calculate('/')">/</button>
                </div>
                 
            
               
            </div>
     
        </div>
    </body>
function calculate(x) {
  document.getElementById('t1').value += x;
}

function Result() {
  var expr = document.getElementById('t1').value;
  document.getElementById('t1').value = eval(expr);
}

function AC() {
  document.getElementById('t1').value = '';
}

function Delete() {
  var x = document.getElementById('t1').value;
  document.getElementById('t1').value = x.slice(0, -1);
}
body {
    font-family: Arial, sans-serif;
    background-color:cyan;
    margin:0;
    height:100vh;
    justify-content:centre;
    align-items:center;
    
}

.calculate
{
    

    border-style: solid;
    width: 300px;
    top:50%;
    left:50%;
    padding: 10px;
    border-radius: 10px;
    
}

}
nav
{
    color:greenrgb(0, 0, 0);
    font-size: medium;
    width: 100%;
    top:0;
    right:0;
    text-align:center;
    position: fixed;
}
.row1
{
    display: flex;
    margin:10;
    justify-content: space-evenly;
}
.row2
{
    display: flex;
    margin: 10;
    justify-content: space-evenly;
}
.row3
{
    display: flex;
    margin:10;
    justify-content: space-evenly;
}
.row4
{
    display: flex;
    margin:10;
    justify-content: space-evenly;
}
body {
    display: flex;
    flex-direction: column;
    align-items: center;
}



```

#OUTPUT:
![alt text](<Screenshot (90).png>)




