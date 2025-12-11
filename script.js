 script.js 
// Small interactivity: theme toggle, download/print
(function(){
  const toggle = document.getElementById('toggleTheme');
  const download = document.getElementById('downloadPdf');
  const current = localStorage.getItem('theme') || 'light';
  if(current === 'dark') document.body.classList.add('dark');

  toggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark? 'dark' : 'light');
    toggle.textContent = isDark? '☀️' : '🌙';
  });

  download.addEventListener('click', ()=>{
    // Suggest using browser print to save as PDF
    window.print();
  });
})();

 