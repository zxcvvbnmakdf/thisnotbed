$(function () {

    let opened = [];
    let started = false;

    $("#btn").click(function () {

        if (!started) {
            started = true;
            $(this).text("Finish");
            $(".card").removeClass("open")
                      .css("background-image", 'url("img/backends.png")');
        } else {
            $(".card").each(function () {
                $(this).css("background-image",
                    "url(" + $(this).data("img") + ")");
            });
            started = false;
            $(this).text("Start");
        }

    });

    $(".card").click(function () {

        if (!started) return;
        if ($(this).hasClass("open")) return;
        if (opened.length == 2) return;

        $(this).css("background-image",
            "url(" + $(this).data("img") + ")");

        opened.push($(this));

        if (opened.length == 2) {

            if (opened[0].data("img") ==
                opened[1].data("img")) {

                opened[0].addClass("open");
                opened[1].addClass("open");
                opened = [];

                if ($(".open").length == 8) {
                    alert("Не работает, простите");
                    $("#btn").text("Start");
                    started = false;
                }

            } else {

                setTimeout(function () {
                    opened[0].css("background-image",
                        'url("img/backends.png")');
                    opened[1].css("background-image",
                        'url("img/backends.png")');
                    opened = [];
                }, 2000);

            }
        }

    });

});