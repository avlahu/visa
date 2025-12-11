document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll('.dropdown-submenu > a').forEach(function(el){
        el.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            let submenu = this.nextElementSibling;

            if(submenu.style.display == "block"){
                submenu.style.display = "none";
            } else {
                document.querySelectorAll('.dropdown-submenu .dropdown-menu').forEach(function(sm){
                    sm.style.display = "none";
                });
                submenu.style.display = "block";
            }
        });
    });
});