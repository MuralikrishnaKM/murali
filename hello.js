let m=1;
const m_r= document.getElementById('normal');
const m_2= document.getElementById('m_2');
const m_3= document.getElementById('m_3');
const m_4= document.getElementById('m_4');
const r= document.getElementById('r');

function display(){
    m_r.textContent=m
};
m_2.addEventListener('click', function(){
    m=m+3
    display()
});
m_3.addEventListener('click', function(){
    m=m*3
    display()
});
m_4.addEventListener('click', function(){
    m=m*4
    display()
});
r.addEventListener('click', function(){
    m=1
    display()
});