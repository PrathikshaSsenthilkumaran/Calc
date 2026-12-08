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
