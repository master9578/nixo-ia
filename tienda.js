const chosen=new Map(),list=document.getElementById('cart-items'),total=document.getElementById('total');
const money=new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
function draw(){
  list.replaceChildren();let qty=0,sum=0;
  for(const [name,entry] of chosen){qty+=entry.qty;sum+=entry.qty*entry.price;
    const row=document.createElement('div');row.className='cart-row';
    const label=document.createElement('span');label.textContent=name+' × '+entry.qty;
    const remove=document.createElement('button');remove.textContent='Quitar '+name;
    remove.onclick=()=>{if(--entry.qty===0)chosen.delete(name);draw()};
    row.append(label,remove);list.append(row);
  }
  if(!qty)list.textContent='Todavía no agregas productos.';
  document.getElementById('count').textContent=qty;
  total.textContent='Total: '+money.format(sum);
}
document.querySelectorAll('.add').forEach(button=>button.onclick=()=>{
  const name=button.closest('article').querySelector('h3').textContent;
  const entry=chosen.get(name)||{qty:0,price:Number(button.dataset.price)};
  entry.qty++;chosen.set(name,entry);draw();
});
draw();
