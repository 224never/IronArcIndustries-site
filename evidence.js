(() => {
 "use strict";
 const picker=document.getElementById('palette');
 const frame=document.getElementById('palette-frame');
 const result=document.getElementById('palette-status');
 if (!picker||!frame||!result) return;
 const data={
  native:['Native','native','Verified FORGE preview option. This illustration simulates the look.'],
  ironbow:['Ironbow-style','ironbow','Verified FORGE preview option. This is a website colour mapping.'],
  'white-hot':['White Hot','white-hot','Website demo only; not listed here as verified in FORGE.'],
  'black-hot':['Black Hot','black-hot','Website demo only; not listed here as verified in FORGE.'],
  amber:['Amber','amber','Website demo only; not listed here as verified in FORGE.'],
  ice:['Ice','ice','Website demo only; not listed here as verified in FORGE.']
 };
 const reset=document.getElementById('palette-reset');
 picker.disabled=false;
 function show(){
  const [name,file,note]=data[picker.value]||data.native;
  frame.src='./media/thermal/'+file+'.webp';
  frame.alt='Synthetic bench scene with the '+name+' mapping applied to the same relative intensities.';
  result.textContent=name+' — '+note;
 }
 picker.addEventListener('change',show);
 if(reset){
  reset.hidden=false;
  reset.addEventListener('click',()=>{picker.value='native';show();picker.focus();});
 }
 show();
})();
