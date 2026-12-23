<?php
/**
 * Template Canvas limpo do Faveni LP Engine.
 * Remove cabeçalho, menu, título e rodapé do tema WordPress mantendo 100% de wp_head(), wp_footer() e Elementor Pro Popups.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<?php wp_head(); ?>
</head>
<body <?php body_class( 'faveni-lp-canvas' ); ?>>
<?php wp_body_open(); ?>
<?php
while ( have_posts() ) :
    the_post();
    the_content();
endwhile;
?>
<?php wp_footer(); ?>
</body>
</html>
