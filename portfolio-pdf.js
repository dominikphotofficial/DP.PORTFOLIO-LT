// Use the same measured layout for downloads and both email attachment paths.
export async function makeDocumentPdf(source, filename, journal = false) {
    if (!window.html2pdf) throw Error('PDF generatorius neįkeltas. Atnaujinkite puslapį.');
    await document.fonts.ready;
    const sheet = source.cloneNode(true);
    sheet.removeAttribute('id');
    sheet.className = 'pdf-export-sheet doc-a4-sheet';
    sheet.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
    // html2pdf's inner A4 width at 96 dpi, with 12 mm margins.
    sheet.style.cssText = 'width:702px;min-width:702px;max-width:702px;height:auto;min-height:0;padding:0;margin:0;border:none;box-sizing:border-box;background:white;color:#111;overflow-wrap:anywhere';
    const host=document.createElement('div');
    host.style.cssText='position:absolute;left:0;top:0;z-index:-1;pointer-events:none;width:702px';
    host.append(sheet);document.body.append(host);
    const tooLong='Dokumentas netelpa viename A4 lape. Sutrumpinkite tekstą arba pašalinkite eilutę.';
    try {
        if(sheet.scrollWidth>703 || (!journal && sheet.scrollHeight>1030)) throw Error(tooLong);
        const worker=window.html2pdf().set({filename,margin:12,image:{type:'jpeg',quality:.98},html2canvas:{scale:2,windowWidth:900,useCORS:true,logging:false},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:journal?['css']:[]}}).from(sheet).toPdf();
        const pdf=await worker.get('pdf');
        if(!journal && pdf.getNumberOfPages()!==1)throw Error(tooLong);
        return pdf;
    }finally{host.remove();}
}

// Restore only the formatting vocabulary used by the document templates.
export function documentMarkup(html) {
    const t=document.createElement('template');t.innerHTML=html;
    const tags=new Set('div span p strong em b i u br h1 h2 h3 h4 table thead tbody tfoot tr th td code ul ol li'.split(' '));
    for(const el of [...t.content.querySelectorAll('*')]){
        if(!tags.has(el.localName)){el.replaceWith(document.createTextNode(el.textContent));continue;}
        for(const attr of [...el.attributes]){
            if(attr.name==='style'){
                for(const key of [...el.style]){
                    if(!/^(font(-[a-z]+)?|line-height|letter-spacing|color|background(-color)?|border(-[a-z-]+)?|margin(-[a-z]+)?|padding(-[a-z]+)?|text-[a-z]+|width|max-width|min-width|height|display|flex|gap|align-items|justify-content|vertical-align|table-layout|box-sizing|overflow-wrap)$/.test(key)||!/^[-#%., a-zA-Z0-9]+$/.test(el.style.getPropertyValue(key)))el.style.removeProperty(key);
                }
            }else if(!(attr.name==='id' && /^(ctr|inv)-[a-z-]+$/.test(attr.value)) && !(attr.name==='class' && ['single-page-doc','pdf-clause-block'].includes(attr.value)) && !(['rowspan','colspan'].includes(attr.name)&&/^\d{1,2}$/.test(attr.value)))el.removeAttribute(attr.name);
        }
    }
    return t.innerHTML;
}
