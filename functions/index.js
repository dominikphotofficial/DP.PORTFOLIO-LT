const {onDocumentCreated} = require('firebase-functions/v2/firestore');
const {initializeApp} = require('firebase-admin/app');
const {getFirestore,FieldValue} = require('firebase-admin/firestore');
initializeApp();
const database='ai-studio-dpportfoliolt-0d398e5b-e665-43c2-8ab2-94507a3cbbce';
const kinds={service_requests:'Mokamos fotosesijos užklausa',tfp_requests:'TFP paraiška',contact_messages:'Žinutė'};
for(const [collection,title] of Object.entries(kinds)){
    exports[collection.replaceAll('_','')+'Received']=onDocumentCreated({document:collection+'/{id}',database,retry:true},async event=>{
        // Trigger Email may listen on the default database while bookings use a named one.
        const queue=getFirestore(collection === 'tfp_requests' && process.env.TFP_MAIL_DATABASE_ID || database).collection('mail');
        if(collection==='tfp_requests'){
            try {
                await queue.doc('owner_'+collection+'_'+event.params.id).create({
                    to:process.env.TFP_NOTIFY_EMAIL || 'info@dominikphotofficial.lt',
                    message:{subject:'Nauja TFP paraiška',text:'Gauta nauja paraiška. Peržiūrėkite ją skiltyje „TFP užklausos“: https://portfolio.dominikphotofficial.lt/admin.html'},
                    createdAt:FieldValue.serverTimestamp()
                });
            } catch(e){if(e.code!==6)throw e;}
        }
        const email=event.data?.get('email');
        if(typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email))return;
        const mail=queue.doc(collection+'_'+event.params.id);
        try{
            await mail.create({to:email,message:{subject:title+' | DP.PORTFOLIO',text:'Ačiū! Jūsų užklausa gauta. Susisieksiu dėl tolesnių žingsnių.\nDominik · DP.PORTFOLIO'},createdAt:FieldValue.serverTimestamp()});
        }catch(e){if(e.code!==6)throw e;}
    });
}

// Enable only after the owner has rotated the old browser token.
if (process.env.TELEGRAM_ENABLED === 'true') {
    const {defineSecret}=require('firebase-functions/params');
    const token=defineSecret('TELEGRAM_BOT_TOKEN');
    for(const [collection,title] of Object.entries(kinds)) {
        exports[collection.replaceAll('_','')+'Notice']=onDocumentCreated({
            document:collection+'/{id}',database,secrets:[token]
        },async()=>{
            const response=await fetch('https://api.telegram.org/bot'+token.value()+'/sendMessage',{
                method:'POST',headers:{'Content-Type':'application/json'},
                body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:title+' · https://portfolio.dominikphotofficial.lt/admin'})
            });
            if(!response.ok)throw Error('Telegram notification failed: '+response.status);
        });
    }
}
