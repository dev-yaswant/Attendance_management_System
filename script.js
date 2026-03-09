let count = 0;

function addAttendance()
{

let name = document.getElementById("studentName").value;
let status = document.getElementById("status").value;

if(name == "")
{
alert("Please enter student name");
return;
}

count++;

let table = document.getElementById("attendanceList");

let row = table.insertRow();

row.insertCell(0).innerHTML = count;
row.insertCell(1).innerHTML = name;
row.insertCell(2).innerHTML = status;

row.insertCell(3).innerHTML =
'<button class="deleteBtn" onclick="deleteRow(this)">Delete</button>';

document.getElementById("studentName").value = "";

}

function deleteRow(btn)
{
let row = btn.parentNode.parentNode;
row.remove();
}