function openLink(itemName) {
    alert("🔗 This will redirect you to the actual download link or website for " + itemName + "!");
    
    let btn = event.target;
    btn.style.backgroundColor = "#e5f0ff";
    btn.innerText = "Link Opened ✓";
}

function ratePost(element) {
    element.innerText = "★★★★★";
    
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
    
    let countSpan = element.nextElementSibling;
    countSpan.innerText = "Thanks for rating!";
    countSpan.style.color = "#007aff";
}

function switchTab(clickedTab) {
    let tabs = document.querySelectorAll('.nav-item');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    clickedTab.classList.add('active');
}
