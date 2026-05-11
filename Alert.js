// 9.2 - Send an alert using JavaScript
document.getElementById("form").addEventListener("submit", function() {
	const value = document.getElementById("spinner").value;
	// 9.3 - Use a Math method
	// 9.5 - Convert between a number and a text
	const convertedValue = Number(value);
	const area = Math.PI * Math.pow(convertedValue, 2);
    alert("Form submitted successfully! The circle area is: " + area.toFixed(2) );
});
