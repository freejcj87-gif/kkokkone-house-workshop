// A keepsake of the child's actual house; all pixels are composed on the device.
const HousePostcard=(()=>{
 let dialog,photo,download,status,generation=0;
 function elements(){
  if(dialog)return;
  dialog=document.createElement('dialog');dialog.className='house-postcard';
  dialog.setAttribute('aria-labelledby','postcard-heading');
  dialog.innerHTML='<header><h2 id="postcard-heading">우리 집 엽서</h2><button type="button" class="quiet-button" id="postcard-close">닫기</button></header><canvas aria-label="게임에서 직접 꾸민 집의 기념 엽서"></canvas><p role="status"></p><a class="action" id="postcard-save" hidden>그림으로 저장</a>';
  photo=dialog.querySelector('canvas');download=dialog.querySelector('a');status=dialog.querySelector('p');
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclose=()=>{generation++;download.removeAttribute('href');download.hidden=true};
  document.body.append(dialog);
 }
 function paint(background,board,title){
  const short=Math.min(board.width,board.height),long=Math.max(board.width,board.height);
  const scale=Math.min(1480/long,Math.max(1,700/short));
  const w=Math.round(board.width*scale),h=Math.round(board.height*scale),margin=Math.round(w*.035);
  const line=Math.max(25,Math.round(w*.043));
  photo.width=w+margin*2;photo.height=h+margin*2+line*2.4;
  const c=photo.getContext('2d');
  c.fillStyle='#fff7e4';c.fillRect(0,0,photo.width,photo.height);
  c.save();c.beginPath();c.rect(margin,margin,w,h);c.clip();
  const cover=Math.max(w/background.naturalWidth,h/background.naturalHeight);
  const bw=background.naturalWidth*cover,bh=background.naturalHeight*cover;
  c.drawImage(background,margin+(w-bw)/2,margin+(h-bh)/2,bw,bh);
  c.drawImage(board,margin,margin,w,h);c.restore();
  const now=new Date(),date=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('.');
  c.fillStyle='#24493b';c.font='bold '+line+'px system-ui,sans-serif';c.fillText(title,margin,margin+h+line*1.24,w);
  c.fillStyle='#526c57';c.font=Math.round(line*.61)+'px system-ui,sans-serif';c.fillText('꼬꼬네 집공방  ·  '+date,margin,margin+h+line*2.12,w);
  return date;
 }
 async function open(draw,images){
  elements();
  if(dialog.open)return;
  const token=++generation,board=document.getElementById('lot-canvas'),back=document.querySelector('.lot-backdrop');
  const title=EstateExhibit.enabled?'꼬꼬네 견본집':Studio.view.overview?'내가 지은 집':Studio.view.level===1?'꼬꼬와 놀던 마당':Studio.view.level+'층에서 보낸 하루';
  download.hidden=true;photo.hidden=true;status.textContent='집 사진을 찍는 중이야.';
  dialog.showModal();
  try{
   draw();
   await Promise.all([back.decode(),...Array.from(images.values(),entry=>entry.ready?null:entry.image.decode())]);
   if(token!==generation)return;
   draw();const date=paint(back,board,title);
   download.href=photo.toDataURL('image/png');download.download='꼬꼬네-집엽서-'+date+'.png';
   photo.hidden=false;download.hidden=false;status.textContent='';
  }catch{if(token===generation)status.textContent='집 그림을 아직 불러오고 있어. 잠시 뒤 다시 찍어 줘.'}
 }
 return {open};
})();
