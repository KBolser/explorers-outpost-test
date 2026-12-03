
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
if(!outpostTesting){

const supabase = createClient('https://nlhfvjtewhjzabfavtei.supabase.co','sb_publishable_q3mef2GDvLz_PA64ZB5V1Q_0wgv8Qp1');
const $=id=>document.getElementById(id);
const popup=$('passportDialog'), status=$('passportStatus'), form=$('passportForm');
// Guest progress stays on this browser. Signed-in progress belongs to the account.
let cloudUserId=null, cloudReady=false, cloudGeneration=0, writeChain=Promise.resolve();
let guestSnapshot=null,guestFieldSnapshot=null,guestStampSnapshot=null;
const bridge=window.explorerProgressBridge;
window.explorerCloudActive=false;
function progressMessage(text,isError=false){message(text,isError)}
async function loadExplorerProgress(user){
 const generation=++cloudGeneration;
 cloudReady=false;window.explorerWelcomeReady=false;
 const switching=cloudUserId!==user.id;
 if(switching){
  if(!cloudUserId){guestSnapshot=bridge.snapshot();guestFieldSnapshot=window.explorerFieldNotes.get();guestStampSnapshot=window.explorerPassportStamps.get();}
  cloudUserId=user.id;
 }
 window.explorerCloudActive=true;
 const {data,error}=await supabase.from('explorer_progress').select('progress').eq('user_id',user.id).maybeSingle();
 if(generation!==cloudGeneration)return;
 if(error){progressMessage('Signed in, but discoveries could not sync: '+error.message,true);return}
 if(data){bridge.apply(data.progress||{});cloudReady=true;window.explorerWelcomeReady=true;return}
 // On the first login, preserve progress from this browser rather than erase it.
 const initial=guestSnapshot||bridge.snapshot();
 const result=await supabase.from('explorer_progress').upsert({user_id:user.id,progress:initial,updated_at:new Date().toISOString()},{onConflict:'user_id',ignoreDuplicates:true});
 if(generation!==cloudGeneration)return;
 if(result.error){progressMessage('Discoveries could not be initialized: '+result.error.message,true);return}
 // Another tab may have created the row; fetch the canonical account copy.
 const latest=await supabase.from('explorer_progress').select('progress').eq('user_id',user.id).maybeSingle();
 if(generation!==cloudGeneration)return;
 if(latest.error){progressMessage('Discoveries could not load: '+latest.error.message,true);return}
 bridge.apply(latest.data?.progress||initial);cloudReady=true;window.explorerWelcomeReady=true;
}
window.explorerDiscoveryReady=()=>!window.explorerCloudActive||cloudReady;
window.saveExplorerProgress=()=>{
 if(!cloudUserId)return;
 if(!cloudReady){progressMessage('Still connecting your Passport. Please try that checkbox again in a moment.',true);return}
 const userId=cloudUserId, generation=cloudGeneration, snapshot=bridge.snapshot();
 writeChain=writeChain.catch(()=>{}).then(async()=>{
  if(generation!==cloudGeneration||userId!==cloudUserId)return;
  const {error}=await supabase.from('explorer_progress').upsert({user_id:userId,progress:snapshot,updated_at:new Date().toISOString()},{onConflict:'user_id'});
  if(error&&generation===cloudGeneration)progressMessage('Could not save discoveries. Check your connection and try again: '+error.message,true);
 });
};
function leaveExplorerProgress(){
 ++cloudGeneration;cloudReady=false;cloudUserId=null;window.explorerCloudActive=false;window.explorerWelcomeReady=true;
 if(guestSnapshot){bridge.apply(guestSnapshot);guestSnapshot=null}if(guestFieldSnapshot){window.explorerFieldNotes.apply(guestFieldSnapshot);guestFieldSnapshot=null}if(guestStampSnapshot!==null){window.explorerPassportStamps.apply(guestStampSnapshot);guestStampSnapshot=null}
}

let mode='signup', activeUser=null;
function message(text,error=false){status.textContent=text;status.classList.toggle('error',error)}
function setMode(next){mode=next;form.hidden=next==='reset';$('nameGroup').hidden=next!=='signup';$('passportSubmit').textContent=next==='signup'?'Create my Passport':'Sign in';$('passportMode').textContent=next==='signup'?'Already a member? Sign in':'New here? Create a Passport';$('explorerPassword').autocomplete=next==='signup'?'new-password':'current-password';message('')}
function openPassport(open){popup.classList.toggle('open',open);popup.setAttribute('aria-hidden',String(!open));if(open){$('closePassport').focus()}else{$('openPassport').focus()}}
$('openPassport').addEventListener('click',()=>openPassport(true));$('closePassport').addEventListener('click',()=>openPassport(false));popup.addEventListener('click',e=>{if(e.target===popup)openPassport(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&popup.classList.contains('open'))openPassport(false)});
$('passportMode').addEventListener('click',()=>setMode(mode==='signup'?'signin':'signup'));
$('passportReset').addEventListener('click',async()=>{const email=$('explorerEmail').value.trim();if(!email){message('Enter your email address first.',true);return}message('Sending password reset email…');const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});message(error?error.message:'If an account exists, a reset email is on its way.',!!error)});
async function ensureProfile(user,requestedName){
 const {data,error}=await supabase.from('explorer_profiles').select('explorer_name').eq('id',user.id).maybeSingle();
 if(error)throw error;
 if(data)return data.explorer_name;
 const fallback=(requestedName||user.user_metadata?.explorer_name||'New Explorer').trim().slice(0,40)||'New Explorer';
 const result=await supabase.from('explorer_profiles').upsert({id:user.id,explorer_name:fallback},{onConflict:'id',ignoreDuplicates:true}).select('explorer_name').maybeSingle();
 if(result.error)throw result.error;
 if(result.data)return result.data.explorer_name;const retry=await supabase.from('explorer_profiles').select('explorer_name').eq('id',user.id).single();if(retry.error)throw retry.error;return retry.data.explorer_name;
}
async function renderUser(user){activeUser=user;if(user){if(cloudUserId!==user.id||!cloudReady)await loadExplorerProgress(user)}else if(cloudUserId)leaveExplorerProgress();$('passportGuest').hidden=!!user;$('passportMember').hidden=!user;$('openPassport').textContent=user?'✧ My Passport':"✧ Explorer's Passport";if(user){try{$('memberName').textContent=await ensureProfile(user)}catch(e){$('memberName').textContent='Explorer';message('Signed in, but profile could not load: '+e.message,true)}}}
form.addEventListener('submit',async e=>{
 e.preventDefault();const email=$('explorerEmail').value.trim(),password=$('explorerPassword').value,name=$('explorerName').value.trim();
 if(mode==='recovery'){const {error}=await supabase.auth.updateUser({password});message(error?error.message:'Password updated! Your Passport is ready.',!!error);if(!error){mode='signin';$('passportMode').hidden=false;$('passportReset').hidden=false;$('explorerEmail').hidden=false;$('explorerEmail').parentElement.querySelector('label[for=explorerEmail]').hidden=false;const {data}=await supabase.auth.getUser();if(data.user)await renderUser(data.user)}return}if(mode==='signup'&&!name){message('Choose an Explorer name first.',true);return}
 const button=$('passportSubmit');button.disabled=true;message('Just a moment…');
 try{
  if(mode==='signup'){
   const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname,data:{explorer_name:name}}});if(error)throw error;
   if(data.session){await renderUser(data.user);message('Your Passport is ready!')}else{message('Check your email for a confirmation link, then return here to sign in.');setMode('signin');message('Check your email for a confirmation link, then return here to sign in.')}
  }else{
   const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;await renderUser(data.user);message('Welcome back!')
  }
 }catch(err){message(err.message||'Something went wrong. Please try again.',true)}finally{button.disabled=false}
});
$('passportSignOut').addEventListener('click',async()=>{const {error}=await supabase.auth.signOut();if(error)message(error.message,true);else{await renderUser(null);setMode('signin');message('Signed out. You can still explore as a guest.')}});
supabase.auth.onAuthStateChange((event,session)=>{if(event==='PASSWORD_RECOVERY'){mode='recovery';$('passportGuest').hidden=false;$('passportMember').hidden=true;$('nameGroup').hidden=true;$('explorerEmail').parentElement.querySelector('label[for=explorerEmail]').hidden=true;$('explorerEmail').hidden=true;$('explorerPassword').value='';$('explorerPassword').autocomplete='new-password';$('passportSubmit').textContent='Set new password';$('passportMode').hidden=true;$('passportReset').hidden=true;openPassport(true);message('Enter your new password below.')}else if(event==='SIGNED_OUT'){renderUser(null)}else if(session?.user&&mode!=='recovery'){setTimeout(()=>renderUser(session.user),0)}});
(async()=>{const {data,error}=await supabase.auth.getUser();if(data?.user)await renderUser(data.user);else if(error&&error.name!=='AuthSessionMissingError')message('Account service: '+error.message,true);else if(!cloudUserId)window.explorerWelcomeReady=true})();

}else{window.explorerCloudActive=false;document.getElementById("passportForm").hidden=true;document.getElementById("passportStatus").textContent="Testing session — account sign-in disabled.";}
