const $ = selector => document.querySelector(selector);
const rooms = [
  {name:'Courtyard Room', photo:'courtyard', rate:14500, size:45, max:2, description:'A carved king bed, a marble bath and a quiet garden courtyard for morning tea.'},
  {name:'Lake Suite', photo:'lake', rate:22500, size:75, max:3, description:'Open the balcony doors to the lake. A separate lounge includes a daybed for a third guest.'},
  {name:'Pool Villa', photo:'pool', rate:38000, size:140, max:4, description:'Two bedrooms open onto a private pool terrace with shaded seating and mountain views.'}
];
const money = amount => '₹' + amount.toLocaleString('en-IN');
const modal = $('dialog');
const arrival = $('#arrival'), departure = $('#departure'), guests = $('#guests');
const day = 86400000;
const iso = ms => new Date(ms).toISOString().slice(0,10);
const today = new Date();
const start = Date.UTC(today.getFullYear(),today.getMonth(),today.getDate());
arrival.min = iso(start);
arrival.value = iso(start + day);
departure.value = iso(start + 3*day);
function syncDates(){
  if(!arrival.value) return;
  departure.min = iso(arrival.valueAsNumber + day);
  if(departure.value < departure.min) departure.value = departure.min;
}
arrival.onchange = syncDates;
syncDates();
function show(title,content){
  $('#panel').innerHTML = '<h2 id="title">'+title+'</h2>'+content;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  $('.close').focus();
}
$('.close').onclick = () => modal.close();
function description(room){
  return room.size+' m² · Up to '+room.max+' adults';
}
rooms.forEach((room,index)=>{
  const card = document.createElement('article');
  card.innerHTML = `<figure><img src="${room.photo}.webp" alt="${room.name}" loading="lazy"></figure>
  <h3>${room.name}</h3>${description(room)}<p>From ${money(room.rate)} per night</p>
  <button class="link" aria-label="Explore ${room.name}">Explore room</button>`;
  $('.cards').append(card);
  card.querySelector('button').onclick = ()=>{
    show(room.name,`<img src="${room.photo}.webp" alt="${room.name}"><p>${room.description}</p>
    <p>${description(room)} · Breakfast included</p><button class="solid" id="pick">Plan a stay</button>`);
    $('#pick').onclick = ()=>{
      modal.close();
      if(+guests.value>room.max || !$('#stay').checkValidity()){
        $('#stay').scrollIntoView();
        if(+guests.value>room.max) listRooms();
        else $('#stay').reportValidity();
      } else review(index);
    };
  };
});
function nights(){return (departure.valueAsNumber-arrival.valueAsNumber)/day}
function summary(){
  const format = field => field.valueAsDate.toLocaleDateString('en-GB',{dateStyle:'medium',timeZone:'UTC'});
  return `<p>${format(arrival)} – ${format(departure)}<br>${nights()} night${nights()===1?'':'s'} · ${guests.selectedOptions[0].text}</p>`;
}
function edit(){
  modal.close();
  $('#stay').scrollIntoView({block:'center'});
  arrival.focus({preventScroll:true});
}
function listRooms(){
  show('Choose your room',summary()+'<p>Demo rates for your entire stay, including breakfast. Only rooms that fit your party are shown.</p>'+
  rooms.map((room,i)=>room.max>=+guests.value?`<button class="choice" data-room="${i}">${room.name}<strong>${money(room.rate*nights())}</strong></button>`:'').join('')+
  '<button class="link" id="edit">Edit dates or guests</button>');
  $('#edit').onclick=edit;
  document.querySelectorAll('[data-room]').forEach(button=>button.onclick=()=>review(button.dataset.room));
}
function review(i){
  const room=rooms[i];
  show(room.name,`<img src="${room.photo}.webp" alt="${room.name}">${summary()}
  <button class="link" id="edit">Edit dates or guests</button>
  <p>${money(room.rate)} × ${nights()} night${nights()===1?"":"s"} including breakfast<br><strong>Total ${money(room.rate*nights())}</strong></p>
  <p>Portfolio demo only. No payment or reservation will be made.</p>
  <button class="solid" id="finish">Complete demo</button> <button class="link" id="back">All rooms</button>`);
  $('#edit').onclick=edit;
  $('#back').onclick=listRooms;
  $('#finish').onclick=()=>show('Demo complete',room.name+summary()+'<strong>'+money(room.rate*nights())+'</strong><p>This is a sample itinerary. No room was booked or payment taken.</p>');
}
$('#stay').onsubmit = event=>{event.preventDefault();listRooms()};
$('#food').onclick=()=>show('Dinner menu','<p>From the tandoor · ₹650<br>Paneer tikka with coriander chutney</p><p>From the palace kitchen · ₹950<br>Laal maas with bajra roti</p><p>From the garden · ₹720<br>Ker sangri with dal and rice</p><p>Dessert · ₹420<br>Saffron malpua with rabri</p>');
function toggleMenu(open){
  $('#nav').classList.toggle('open',open);
  $('.menu').setAttribute('aria-expanded',open);
}
$('.menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',event=>{if(!event.target.closest('.menu'))toggleMenu(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape')toggleMenu(false)});
const controls=document.querySelectorAll('.slides button');
controls.forEach((button,index)=>button.onclick=()=>{
  controls.forEach((item,i)=>item.setAttribute('aria-pressed',i===index));
  document.querySelectorAll('.scene').forEach((image,i)=>image.classList.toggle('active',i===index));
});
