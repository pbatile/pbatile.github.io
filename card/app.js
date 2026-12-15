const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const icons={
call:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q-1 3-7 1Q4 17 2 7q0-4 2-4Z',
text:'M21 11a9 9 0 0 1-13 8l-5 2 1-5a9 9 0 1 1 17-5ZM8 11h.1m3.9 0h.1m3.9 0h.1',
pin:'M20 10Q20 15 12 22 4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
mail:'M3 5h18v14H3zM3 6l9 7 9-7',
web:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
save:'M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2q0-4 5-4h6q4 0 4 5v1m2-13v6m-3-3h6',
share:'M12 15V2m-4 4 4-4 4 4M7 10H4v11h16V10h-3',
}
all('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[el.dataset.icon]+'"/></svg>'))
$('#share').onclick=async()=>{
const url='https://pbatile.com/card/'
try{
if(navigator.share){await navigator.share({title:'PBA Tile & Marble',url});return}
await navigator.clipboard.writeText(url)
$('#status').textContent='Business card link copied.'
}catch(e){if(e.name!=='AbortError')location.href='mailto:?subject=PBA%20Tile%20%26%20Marble&body='+encodeURIComponent(url)}
}
