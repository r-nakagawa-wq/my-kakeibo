/* Shared operation messages. Confirmations resolve only after explicit choice. */
window.KakeiboMessage = (() => {
    let active = null;
    const success = /(?:保存|登録|復元|取り込み|変更|コピー|記録)(?:が完了しました|しました|を完了しました)/;
    function notify(message, kind) {
        const text = String(message);
        kind ||= success.test(text) ? 'success' : /確認|ありません|一致/.test(text) && !/失敗|できません/.test(text) ? 'warning' : 'error';
        const host = [...document.querySelectorAll('dialog[open]')].at(-1) || document.body;
        const el = document.createElement('div');
        el.className = 'kb-operation-toast'; el.dataset.kind = kind;
        el.setAttribute('role', kind === 'error' ? 'alert' : 'status');
        const mark = document.createElement('span'); mark.textContent = kind === 'success' ? '✓' : '!'; mark.setAttribute('aria-hidden','true');
        const content = document.createElement('span'); content.textContent = text;
        const close = document.createElement('button'); close.type='button'; close.textContent='×'; close.setAttribute('aria-label','通知を閉じる');
        el.append(mark,content,close); host.append(el);
        let timer; const remove=()=>{clearTimeout(timer);el.remove();}; close.onclick=remove;
        if(kind==='success')timer=setTimeout(remove,3000);
    }
    function confirm(message, options={}) {
        if(active) return Promise.resolve(false);
        const text=String(message), danger=/削除|上書き/.test(text), bulk=options.bulk===true;
        const dialog=document.createElement('dialog'); dialog.className='kb-operation-dialog';
        const title=document.createElement('h2'); title.id='kb-operation-title'; title.textContent=bulk?'カテゴリーの一括変更':danger?'操作の確認':'確認';
        dialog.setAttribute('aria-labelledby',title.id);
        const body=document.createElement('p'); body.textContent=text;
        const buttons=document.createElement('div'); buttons.className='kb-operation-buttons';
        const no=document.createElement('button'); no.type='button'; no.textContent=bulk?'この取引だけ変更する':'キャンセル';
        const yes=document.createElement('button'); yes.type='button'; yes.textContent=bulk?'すべて変更する':/完全に削除|削除しますか/.test(text)?'削除する':/上書き/.test(text)?'復元する':'続行する'; yes.dataset.primary='true'; if(danger)yes.dataset.danger='true';
        buttons.append(no,yes);dialog.append(title,body,buttons);document.body.append(dialog);active=dialog;
        return new Promise(resolve=>{let settled=false;const finish=value=>{if(settled)return;settled=true;active=null;if(dialog.open)dialog.close();dialog.remove();resolve(value);};no.onclick=()=>finish(false);yes.onclick=()=>finish(true);dialog.addEventListener('cancel',e=>{e.preventDefault();finish(false);});dialog.addEventListener('close',()=>finish(false));try{dialog.showModal();no.focus();}catch(e){finish(false);}});
    }
    return {notify,confirm};
})();
