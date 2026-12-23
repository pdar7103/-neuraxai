function visual(i){
 const colors=['#72ddff','#a698ff','#7dfbe4','#ff909f','#67caff','#ef9cff','#7ddfff','#aaffbb','#bcb0ff','#6af8ff','#f6bc71','#a690f9','#72daff','#96f5de','#ffa589','#be9cff']
 let c=colors[i%16], serial=0
 const path=(d,k='')=>'<path class="'+k+'" d="'+d+'"/>',box=(x,y,w,h,k='',r=6)=>'<rect class="'+k+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>',dot=(x,y,r,k='')=>'<circle class="'+k+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>',repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join(''),wrap=(k,body)=>'<g class="'+k+'">'+body+'</g>',txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'">'+s+'</text>',check=path('M146 74l10 10 20-23','draw')
 const doc=box(62,18,76,108)+path('M77 39h45M77 56h40M77 73h47M77 90h34M77 107h42')
 const designs=[
 repeat(5,j=>{let a=j*1.256,x=160+104*Math.cos(a),y=72+52*Math.sin(a);return path('M160 72L'+x+' '+y,'packet')+dot(x,y,10)})+dot(160,72,26)+wrap('bob',box(142,59,36,26)+path('M153 69v6m14-6v6')),
 doc+wrap('scan',box(72,34,57,10,'solid'))+path('M143 68h60','packet')+repeat(4,j=>box(206,22+j*27,58,19,j===2?'glint':''))+wrap('slide',dot(222,70,19)+path('M236 84l20 20')),
 repeat(4,j=>repeat(3,k=>path('M65 '+(27+45*k)+'L160 '+(18+36*j)+'L255 '+(27+45*k),'packet')))+repeat(4,j=>dot(160,18+36*j,8,'glint'))+repeat(3,j=>dot(65,27+45*j,9)+dot(255,27+45*j,9)),
 path('M51 72H125Q140 72 140 54V36H264M140 69V108H264','packet')+box(28,52,40,40)+path('M54 59L42 73h11l-9 12')+box(118,51,42,42)+txt(128,77,'AI')+box(234,17,43,34,'glint')+box(234,91,43,34)+path('M235 20l20 17 20-17M244 107l7 7 14-14'),
 repeat(35,j=>'<g style="animation-delay:-'+j*.17+'s" class="speak">'+box(41+j*7,72-(8+36*Math.sin(j*.31)**2),3,16+72*Math.sin(j*.31)**2,'solid')+'</g>'),
 box(87,19,146,105)+wrap('reveal',path('M88 107l44-53 45 50 23-23 32 30')+dot(200,45,11,'solid'))+wrap('slide',path('M133 24l6 16 16 6-16 6-6 16-6-16-16-6 16-6Z','solid')),
 path('M45 20v100h235')+repeat(8,j=>box(60+j*27,112-j*10,13,7+j*10,'bar'))+path('M54 98L98 79L133 87L191 43L226 58L271 18','draw'),
 box(74,13,172,118)+path('M128 52l32-18 32 18v40l-32 18-32-18ZM128 52l32 19 32-19M160 71v39')+path('M105 55V30h24m66 0h20v25m0 34v26h-24m-65 0h-21V89','glint')+wrap('scan',path('M70 38H250','bright')),
 box(57,12,206,120)+path('M57 36h206M100 36v96M68 53h20m-20 15h20m-20 15h20')+dot(70,24,3,'solid')+box(114,48,53,29)+box(178,48,70,29)+path('M116 114l34-21 26 9 27-16 40 17','draw'),
 wrap('plug',box(37,48,78,48)+path('M115 62h23m-23 20h23M10 72h27'))+wrap('socket',box(205,48,78,48)+path('M283 72h26'))+txt(62,77,'API')+txt(223,77,'MCP'),
 doc+wrap('slide',box(153,26,105,94)+txt(171,54,'$ 420')+path('M166 67h78m-78 16h48m-48 16h55','draw')),
 path('M160 12l55 20v41q-5 38-55 59-50-21-55-59V32Z')+dot(160,72,32,'glint')+check,
 repeat(3,j=>box(68,18+37*j,121,29)+dot(83,32+37*j,4,'glint')+path('M101 '+(32+j*37)+'h69'))+wrap('bob',path('M201 89c-42-3-30-46-7-46 8-40 63-31 65 5 32 5 27 42 4 41Z')+path('M228 108V54m-15 16 15-16 15 16','packet')),
 repeat(3,j=>box(44+j*79,25,69,94)+path('M53 '+(93-j*16)+'h51','glint'))+wrap('slide',dot(166,68,26)+path('M184 86l31 30','bright')),
 box(63,14,194,116)+txt(80,41,'STATUS')+dot(235,35,5,'glint')+path('M73 85h44l10-28 13 55 17-61 15 39 10-14 10 9h52','draw'),
 wrap('bob',box(43,18,129,62)+txt(59,56,'Hello!'))+wrap('slide',box(148,69,129,58)+txt(169,104,'Hola!'))
 ]
 return '<svg class="motion" viewBox="0 0 320 144" style="--t:'+c+'" aria-hidden="true">'+designs[i%16]+'</svg>'
}
