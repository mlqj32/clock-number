function updateClock() {
			var now = new Date();
			var hours = now.getHours();
			var minutes = now.getMinutes();
			var seconds = now.getSeconds();
			var hourHand = document.querySelector('.clock .hour');
			var minuteHand = document.querySelector('.clock .minute');
			var secondHand = document.querySelector('.clock .second');
			var hourAngle = (hours % 12) / 12 * 360 + minutes / 60 * 30;
			var minuteAngle = minutes / 60 * 360;
			var secondAngle = seconds / 60 * 360;
			hourHand.style.transform = `rotate(${hourAngle}deg)`;
			minuteHand.style.transform = `rotate(${minuteAngle}deg)`;
			secondHand.style.transform = `rotate(${secondAngle}deg)`;
		}
		setInterval(updateClock, 1000);
		
var d = new Date()
var nhour = d.getHours(), nminute = d.getMinutes(), nsecond = d.getSeconds();
function update(){
	nsecond++;
	if(nsecond==60){
		nsecond = 0;
		nminute++;
	}
	if(nminute==60){
		nminute = 0;
		nhour++;
	}
	if(nhour==24){
		nhour = 0;
		if(nsecond==0) window.location.reload();
	}
	document.getElementById("shijian").innerHTML = zero(nhour)+':'+zero(nminute)+':'+zero(nsecond);
}
function zero(n){
	if(n<10) n="0"+n;
	return n;
}
update();
setInterval("update()",1000);