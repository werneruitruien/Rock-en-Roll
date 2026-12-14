$(document).ready(function() {

    $("#zoekbalk").on("keyup", function() {
        let zoekterm = $(this).val().toLowerCase().trim();
        let aantalGevonden = 0;

        $(".zoekbaar-item").each(function() {
            let tekstInBlok = $(this).text().toLowerCase();

            if (tekstInBlok.indexOf(zoekterm) > -1) {
                $(this).fadeIn(200);
                aantalGevonden++;
            } else {
                $(this).hide();
            }
        });

        if (aantalGevonden === 0) {
            $("#geen-resultaten").show();
        } else {
            $("#geen-resultaten").hide();
        }
    });

    $("#zoekknop").click(function() {
        $("#zoekbalk").val("").trigger("keyup");
    });

});

