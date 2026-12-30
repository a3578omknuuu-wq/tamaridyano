import {sign,current,json,cookie} from './auth.js';
const student=()=>({id:'shared-grade1',name:'طالب تمريضانو',grade:1,code_label:'موحد',exp:Date.now()+1209600000});
export default {async fetch(request,env){
 const path=new URL(request.url).pathname;
 if(path.startsWith('/api/')){
 try{
 if(!env.STUDENT_ACCESS_CODE||!env.SESSION_SECRET)return json({error:'إعدادات الدخول غير مكتملة.'},503);
 if(path==='/api/login'&&request.method==='POST'){
 const {code}=await request.json();
 if(typeof code!=='string'||code.trim()!==env.STUDENT_ACCESS_CODE)return json({error:'كود الدخول غير صحيح.'},401);
 const s=student();return json({ok:true,student:s},200,{'set-cookie':cookie(await sign(s,env.SESSION_SECRET))});
 }
 if(path==='/api/me'&&request.method==='GET'){
 const s=await current(request,env);return s?json({student:s}):json({error:'غير مسجل الدخول'},401);
 }
 if(path==='/api/logout'&&request.method==='POST')return json({ok:true},200,{'set-cookie':cookie('',0)});
 return json({error:'غير موجود'},404);
 }catch{return json({error:'تعذر تسجيل الدخول.'},500)}
 }
 if(path==='/ADMIN.html')return new Response('لوحة الأكواد الفردية غير مستخدمة في هذه النسخة.',{status:404});
 if(path.startsWith('/books/')){
 try{if(!await current(request,env))return new Response('يجب تسجيل الدخول أولاً.',{status:401});}catch{return new Response('يجب تسجيل الدخول أولاً.',{status:401});}
 }
 return env.ASSETS.fetch(request);
}};
// Tamaridyano Worker
