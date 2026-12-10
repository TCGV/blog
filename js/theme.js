$(function () {

    $('.site-navigation .navbar-collapse').on('show.bs.collapse hide.bs.collapse', function (event) {
        $(this).siblings('.navbar-header').find('.navbar-toggle').attr('aria-expanded', event.type === 'show');
    });

    var $articleBodies = $('.article .content, .article .post-content');
    var $tables = $articleBodies.find('table.basic-table');

    $tables.each(function () {
        var $table = $(this);
        if (!$table.parent().hasClass('table-wrapper')) {
            $table.wrap('<div class="table-wrapper"></div>');
        }
    });

    var $scrollRegions = $tables.parent().add($articleBodies.find('pre')).not('[tabindex]');
    function updateScrollTargets() {
        $scrollRegions.each(function () {
            $(this).attr('tabindex', this.scrollWidth > this.clientWidth ? '0' : null);
        });
    }

    updateScrollTargets();
    $(window).resize(updateScrollTargets);

    positionFooter();
    $(window).resize(positionFooter);
    setInterval(positionFooter, 250);

    function positionFooter() {

        var $footer = $('.footer');
        var _fixed = 'navbar-fixed-bottom';
        
        var dH = $(document).height();
        var wH = $(window).height();

        if (dH > wH) {
            if ($footer.hasClass(_fixed)) {
                $footer.removeClass(_fixed);
            }
        } else if (!$footer.hasClass(_fixed)) {
            $footer.addClass(_fixed);
        }

    }

});
