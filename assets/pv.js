(function(){
  var maps='https://www.google.com/maps/search/?api=1&query=Physiovertex+Physiotherapy+and+Rehab+Centre%2C+Shop+No+14+Ruparel+Millenia%2C+Jerbai+Wadia+Rd%2C+New+Police+Lines%2C+Parel%2C+Mumbai%2C+Maharashtra+400012';
  var wa='https://wa.me/917208683550?text='+encodeURIComponent("Hi PhysioVertex, I'd like to book a physiotherapy session.");
  var icon='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7a10.7 10.7 0 0 1-5.5-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.3 3.4 14.8 14.8 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.4z"/></svg>';
  var d=document.createElement('div');
  d.innerHTML='<a class="pv-wa" href="'+wa+'" target="_blank" rel="noopener" aria-label="Chat with PhysioVertex on WhatsApp">'+icon+'</a>'+
    '<nav class="pv-bar" aria-label="Quick contact"><a href="tel:+917208683550">📞 Call</a><a href="'+wa+'" target="_blank" rel="noopener">WhatsApp</a><a href="/#form-section">📅 Book</a></nav>';
  while(d.firstChild) document.body.appendChild(d.firstChild);
  // Open/closed status in IST: Mon-Sat 9-22, Sun 10-13
  var now=new Date(Date.now()+(330+new Date().getTimezoneOffset())*60000);
  var day=now.getDay(), h=now.getHours()+now.getMinutes()/60;
  var o=day===0?10:9, c=day===0?13:22, txt;
  if(h>=o&&h<c) txt='🟢 Open now · until '+(c===22?'10 PM':'1 PM');
  else txt='Opens '+((h<o)?'today':'tomorrow')+' at '+(((h<o)?day:(day+1)%7)===0?'10 AM':'9 AM');
  if(window.matchMedia('(max-width:768px)').matches) document.querySelectorAll('.pv-cond').forEach(function(e){e.open=false});
  document.querySelectorAll('.pv-open').forEach(function(e){e.textContent=txt});
})();
