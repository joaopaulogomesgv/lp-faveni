<?php
/**
 * Plugin Name:       Faveni LP Engine — Performance, Shortcodes & LGPD
 * Description:       Serve as Landing Pages de alta conversão do Grupo Educacional Faveni via shortcode com otimização extrema mobile (LCP/CLS/TBT), compatibilidade total com Elementor Pro (Popups e Formulários), preservação de UTMs e controle LGPD.
 * Version:           2.1.0
 * Author:            Grupo Educacional Faveni
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Text Domain:       faveni-lp-engine
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'FAVENI_LP_VERSION', '2.1.0' );
define( 'FAVENI_LP_DIR', plugin_dir_path( __FILE__ ) );
define( 'FAVENI_LP_URL', plugin_dir_url( __FILE__ ) );
define( 'FAVENI_LP_OPTION', 'faveni_lp_engine_settings' );

/**
 * Catálogo oficial das Landing Pages incluídas no micro-plugin.
 */
function faveni_lp_get_catalog() {
    return array(
        'pos-2027' => array(
            'title'    => 'Pós-Graduação 2027 (R$ 79,90/mês · Modo Claro/Escuro)',
            'category' => 'Campanha 2027',
            'popup_id' => 3641,
            'lcp_url'  => FAVENI_LP_URL . 'assets/img/capa-video-2027.jpg',
            'notes'    => 'LP 2027 com onda 3D no mouse, alternância Claro/Escuro, selos MEC Nota 5 / Google / RA1000 e cards visuais.',
        ),
        'neuropsicopedagogia-2027' => array(
            'title'    => 'Neuropsicopedagogia Institucional e Clínica 2027 (750h · R$ 79,90/mês)',
            'category' => 'Campanha 2027',
            'popup_id' => 3525,
            'lcp_url'  => FAVENI_LP_URL . 'assets/img/capa-video-2027.jpg',
            'notes'    => 'Modelo 2027 (Claro/Escuro + onda 3D) com grade completa validada de 15 disciplinas (750h) e Popup #3525.',
        ),
        'v1' => array(
            'title'    => 'Pós-Graduação V1 (Banner Principal + Mapa Brasil)',
            'category' => 'Catálogo Geral',
            'popup_id' => 3641,
            'lcp_url'  => 'https://favenimatriculas.com.br/wp-content/webp-express/webp-images/uploads/2025/11/BANNER-NEW2-.png.webp',
            'notes'    => 'LP V1 com banner principal WebP, cronômetro, mapa interativo do Brasil e depoimentos.',
        ),
        'pos-geral' => array(
            'title'    => 'Pós-Graduação Geral (+1.000 Cursos)',
            'category' => 'Catálogo Geral',
            'popup_id' => 3641,
            'lcp_url'  => 'https://i.ytimg.com/vi/CsZJABaeRPE/maxresdefault.jpg',
            'notes'    => 'LP principal do catálogo geral de pós-graduação EAD.',
        ),
        'pos-geral-v2' => array(
            'title'    => 'Pós-Graduação Geral V2 (Tráfego Pago / A/B)',
            'category' => 'Catálogo Geral',
            'popup_id' => 3641,
            'lcp_url'  => 'https://i.ytimg.com/vi/CsZJABaeRPE/maxresdefault.jpg',
            'notes'    => 'Variante A/B com message match (?kw= ou utm_term) e vídeo no hero.',
        ),
        'black-friday' => array(
            'title'    => 'Black Friday — Pós-Graduação (12x de R$58,25)',
            'category' => 'Campanha Sazonal',
            'popup_id' => 3859,
            'lcp_url'  => '',
            'notes'    => 'Campanha sazonal com cronômetro regressivo configurável no painel.',
        ),
        'aba' => array(
            'title'    => 'Pós-Graduação em ABA',
            'category' => 'Educação & Saúde',
            'popup_id' => 3573,
            'lcp_url'  => 'https://i.ytimg.com/vi/BwfHfqUc8oY/maxresdefault.jpg',
            'notes'    => 'Análise do Comportamento Aplicada (ABA) — grade completa.',
        ),
        'neuropsicopedagogia' => array(
            'title'    => 'Neuropsicopedagogia Institucional e Clínica',
            'category' => 'Educação & Saúde',
            'popup_id' => 3525,
            'lcp_url'  => 'https://i.ytimg.com/vi/BwfHfqUc8oY/maxresdefault.jpg',
            'notes'    => 'Especialização em Neuropsicopedagogia Institucional e Clínica.',
        ),
        'aee' => array(
            'title'    => 'Atendimento Educacional Especializado (AEE)',
            'category' => 'Educação Inclusiva',
            'popup_id' => 3582,
            'lcp_url'  => 'https://i.ytimg.com/vi/BwfHfqUc8oY/maxresdefault.jpg',
            'notes'    => 'Pós-graduação em AEE com grade curricular validada.',
        ),
        'educacao-especial-inclusiva' => array(
            'title'    => 'Educação Especial e Inclusiva',
            'category' => 'Educação Inclusiva',
            'popup_id' => 3661,
            'lcp_url'  => 'https://i.ytimg.com/vi/BwfHfqUc8oY/maxresdefault.jpg',
            'notes'    => 'Pós-graduação em Educação Especial e Inclusiva.',
        ),
        'alfabetizacao-letramento' => array(
            'title'    => 'Alfabetização e Letramento',
            'category' => 'Educação',
            'popup_id' => 3693,
            'lcp_url'  => 'https://i.ytimg.com/vi/BwfHfqUc8oY/maxresdefault.jpg',
            'notes'    => 'Pós-graduação em Alfabetização e Letramento.',
        ),
        'pos-chatgpt' => array(
            'title'    => 'Pós-Graduação ChatGPT e Inteligência Artificial',
            'category' => 'Tecnologia & IA',
            'popup_id' => 3719,
            'lcp_url'  => 'https://i.ytimg.com/vi/CsZJABaeRPE/maxresdefault.jpg',
            'notes'    => 'Especialização focada em IA Generativa e produtividade.',
        ),
        'segunda-graduacao' => array(
            'title'    => 'Segunda Graduação',
            'category' => 'Graduação',
            'popup_id' => 3597,
            'lcp_url'  => 'https://i.ytimg.com/vi/CsZJABaeRPE/maxresdefault.jpg',
            'notes'    => 'Segunda Graduação EAD Faveni.',
        ),
        'obrigado' => array(
            'title'    => 'Página de Obrigado (Pós-Cadastro)',
            'category' => 'Conversão',
            'popup_id' => 0,
            'lcp_url'  => '',
            'notes'    => 'Confirmação pós-formulário com próximos passos, credenciais MEC e evento dataLayer (faveni_thank_you).',
        ),
    );
}

/**
 * Retorna configurações com defaults seguros.
 */
function faveni_lp_get_settings() {
    $defaults = array(
        'clean_assets'  => 1,
        'remove_emojis' => 1,
        'lgpd_banner'   => 1,
        'privacy_url'   => home_url( '/politica-de-privacidade/' ),
        'terms_url'     => home_url( '/termos-de-uso/' ),
        'bf_deadline'   => '',
    );
    $saved = get_option( FAVENI_LP_OPTION, array() );
    if ( ! is_array( $saved ) ) {
        $saved = array();
    }
    return wp_parse_args( $saved, $defaults );
}

/**
 * Detecta o slug da LP presente na página atual (funciona em post_content E no Elementor _elementor_data).
 */
function faveni_lp_detect_current_slug() {
    static $detected = null;
    if ( null !== $detected ) {
        return $detected;
    }

    $detected = '';
    if ( is_admin() || ! is_singular() ) {
        return $detected;
    }

    $post_id = get_queried_object_id();
    if ( ! $post_id ) {
        return $detected;
    }

    $catalog = faveni_lp_get_catalog();
    $sources = array();

    $post = get_post( $post_id );
    if ( $post && ! empty( $post->post_content ) ) {
        $sources[] = $post->post_content;
    }

    $el_data = get_post_meta( $post_id, '_elementor_data', true );
    if ( is_string( $el_data ) && '' !== $el_data ) {
        $sources[] = $el_data;
    }

    foreach ( $sources as $blob ) {
        if ( preg_match( '/\[faveni_lp\b[^\]]*(?:slug|curso)\s*=\s*(?:["\']|&quot;|\\\\")([a-z0-9\-]+)(?:["\']|&quot;|\\\\")/i', $blob, $m ) ) {
            $slug = sanitize_key( $m[1] );
            if ( isset( $catalog[ $slug ] ) ) {
                $detected = $slug;
                return $detected;
            }
        }
    }

    return $detected;
}

/**
 * Verifica se estamos no modo de edição do Elementor (nunca limpar assets no editor).
 */
function faveni_lp_is_elementor_editor() {
    if ( isset( $_GET['elementor-preview'] ) || isset( $_GET['preview'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
        return true;
    }
    if ( class_exists( '\Elementor\Plugin' ) && \Elementor\Plugin::$instance && isset( \Elementor\Plugin::$instance->editor ) ) {
        if ( \Elementor\Plugin::$instance->editor->is_edit_mode() ) {
            return true;
        }
    }
    return false;
}

/**
 * Injeta preconnect, preload do LCP, Google Fonts não bloqueante e CSS minificado no <head> real.
 */
add_action( 'wp_head', function () {
    $slug = faveni_lp_detect_current_slug();
    if ( '' === $slug ) {
        return;
    }

    $catalog  = faveni_lp_get_catalog();
    $meta     = $catalog[ $slug ];
    $css_file = FAVENI_LP_DIR . 'templates/' . $slug . '/style.min.css';
    $fonts    = in_array( $slug, array( 'pos-2027', 'neuropsicopedagogia-2027' ), true )
        ? 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=optional'
        : 'https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=optional';

    echo "\n<!-- Faveni LP Engine v" . esc_html( FAVENI_LP_VERSION ) . " (" . esc_html( $slug ) . ") -->\n";
    echo '<link rel="preconnect" href="https://fonts.googleapis.com">' . "\n";
    echo '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";

    if ( ! empty( $meta['lcp_url'] ) ) {
        echo '<link rel="preload" as="image" href="' . esc_url( $meta['lcp_url'] ) . '" fetchpriority="high">' . "\n";
    }

    echo '<link rel="preload" as="style" href="' . esc_url( $fonts ) . '">' . "\n";
    echo '<link rel="stylesheet" href="' . esc_url( $fonts ) . '" media="print" onload="this.media=\'all\'">' . "\n";
    echo '<noscript><link rel="stylesheet" href="' . esc_url( $fonts ) . '"></noscript>' . "\n";
}, 2 );

/**
 * Injeta o CSS minificado da LP no final do <head> (prioridade 999, APÓS o frontend.min.css do Elementor)
 * com blindagem contra regras globais do Elementor (.elementor img { height: auto }).
 */
add_action( 'wp_head', function () {
    $slug = faveni_lp_detect_current_slug();
    if ( '' === $slug ) {
        return;
    }

    $css_file = FAVENI_LP_DIR . 'templates/' . $slug . '/style.min.css';
    $shield   = '.wp-site-blocks>header,.wp-site-blocks>footer,header.wp-block-template-part,footer.wp-block-template-part,#site-header,#site-footer,.page-header,.wp-block-post-title,.entry-header{display:none!important;}'
              . '.wp-site-blocks,.wp-site-blocks>main,.entry-content,.wp-block-post-content{padding:0!important;margin:0!important;max-width:none!important;width:100%!important;}'
              . '.logo img,.nav .logo img,.footer-logo{height:40px!important;width:auto!important;max-height:40px!important;}'
              . '.brand-link img{height:34px!important;width:auto!important;}'
              . '.footer-brand img{height:38px!important;width:auto!important;}'
              . '.video-frame img,.hero-video-card img,.vs-media img{width:100%!important;height:100%!important;object-fit:cover!important;}'
              . '.video-frame img{object-position:center top!important;}'
              . '.hero-video-card img{object-position:center 15%!important;}'
              . '.vquote-media video,.vquote-media img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;}';

    if ( file_exists( $css_file ) ) {
        $css = file_get_contents( $css_file ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
        if ( $css ) {
            echo '<style id="faveni-lp-css">' . $css . $shield . '</style>' . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
        }
    }
}, 999 );

/**
 * Limpeza cirúrgica de assets bloqueantes (Gutenberg/Tema/Emojis) e enqueue defer do JS da LP + LGPD.
 * Mantém 100% intactos: Elementor Pro, Popup, Form (admin-ajax.php), jQuery e utm-preserver.
 */
add_action( 'wp_enqueue_scripts', function () {
    $slug = faveni_lp_detect_current_slug();
    if ( '' === $slug ) {
        return;
    }

    $settings = faveni_lp_get_settings();

    // 1. Limpeza cirúrgica (apenas fora do editor Elementor)
    if ( ! empty( $settings['clean_assets'] ) && ! faveni_lp_is_elementor_editor() ) {
        $dequeue_styles = array(
            'wp-block-library',
            'wp-block-library-theme',
            'wc-blocks-style',
            'global-styles',
            'classic-theme-styles',
            'hello-elementor',
            'hello-elementor-theme-style',
            'hello-elementor-header-footer',
        );
        foreach ( $dequeue_styles as $handle ) {
            wp_dequeue_style( $handle );
            wp_deregister_style( $handle );
        }

        if ( ! is_user_logged_in() ) {
            wp_dequeue_style( 'dashicons' );
        }

        wp_dequeue_script( 'wp-embed' );
    }

    // 2. Remover emojis nativos do WP
    if ( ! empty( $settings['remove_emojis'] ) && ! faveni_lp_is_elementor_editor() ) {
        remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
        remove_action( 'wp_print_styles', 'print_emoji_styles' );
    }

    // 3. Script da LP carregado com defer (cacheado pela Cloudflare)
    $js_rel  = 'templates/' . $slug . '/script.js';
    $js_path = FAVENI_LP_DIR . $js_rel;
    if ( file_exists( $js_path ) ) {
        wp_enqueue_script(
            'faveni-lp-script',
            FAVENI_LP_URL . $js_rel,
            array(),
            FAVENI_LP_VERSION . '.' . filemtime( $js_path ),
            array(
                'in_footer' => true,
                'strategy'  => 'defer',
            )
        );

        // Permite sobrescrever o prazo da Black Friday pelo painel sem mexer em código
        if ( 'black-friday' === $slug && ! empty( $settings['bf_deadline'] ) ) {
            wp_add_inline_script(
                'faveni-lp-script',
                'window.FAVENI_BF_DEADLINE = ' . wp_json_encode( sanitize_text_field( $settings['bf_deadline'] ) ) . ';',
                'before'
            );
        }
    }

    // 4. Máscara de telefone global para formulários e Popups do Elementor Pro (bloqueia letras, defer)
    $mask_path = FAVENI_LP_DIR . 'assets/js/elementor-tel-mask.js';
    if ( file_exists( $mask_path ) ) {
        wp_enqueue_script(
            'faveni-lp-tel-mask',
            FAVENI_LP_URL . 'assets/js/elementor-tel-mask.js',
            array(),
            FAVENI_LP_VERSION . '.' . filemtime( $mask_path ),
            array(
                'in_footer' => true,
                'strategy'  => 'defer',
            )
        );
    }

    // 5. Banner LGPD leve + Google Consent Mode v2 (defer, zero CLS)
    if ( ! empty( $settings['lgpd_banner'] ) && ! faveni_lp_is_elementor_editor() ) {
        $lgpd_path = FAVENI_LP_DIR . 'assets/js/lgpd-consent.js';
        if ( file_exists( $lgpd_path ) ) {
            wp_enqueue_script(
                'faveni-lp-lgpd',
                FAVENI_LP_URL . 'assets/js/lgpd-consent.js',
                array(),
                FAVENI_LP_VERSION . '.' . filemtime( $lgpd_path ),
                array(
                    'in_footer' => true,
                    'strategy'  => 'defer',
                )
            );
            wp_localize_script(
                'faveni-lp-lgpd',
                'FAVENI_LGPD',
                array(
                    'privacyUrl' => esc_url_raw( $settings['privacy_url'] ),
                    'termsUrl'   => esc_url_raw( $settings['terms_url'] ),
                )
            );
        }
    }
}, 999 );

/**
 * Fallback do atributo defer para versões mais antigas do WordPress (< 6.3).
 */
add_filter( 'script_loader_tag', function ( $tag, $handle ) {
    if ( in_array( $handle, array( 'faveni-lp-script', 'faveni-lp-lgpd', 'faveni-lp-tel-mask' ), true ) && false === strpos( $tag, 'defer' ) ) {
        return str_replace( ' src=', ' defer src=', $tag );
    }
    return $tag;
}, 10, 2 );

/**
 * Shortcode oficial: [faveni_lp slug="pos-geral-v2"] (também aceita curso="...").
 */
add_shortcode( 'faveni_lp', function ( $atts ) {
    $atts = shortcode_atts(
        array(
            'slug'  => '',
            'curso' => '',
        ),
        $atts,
        'faveni_lp'
    );

    $slug    = sanitize_key( ! empty( $atts['slug'] ) ? $atts['slug'] : $atts['curso'] );
    $catalog = faveni_lp_get_catalog();

    if ( '' === $slug || ! isset( $catalog[ $slug ] ) ) {
        if ( current_user_can( 'edit_posts' ) ) {
            return '<div style="padding:16px;background:#fff3cd;border:1px solid #ffe69c;color:#664d03;border-radius:8px;font-family:sans-serif;"><strong>Faveni LP Engine:</strong> slug inválido ou não informado. Consulte o menu <em>Faveni LPs</em> no painel do WordPress.</div>';
        }
        return '';
    }

    $body_file = FAVENI_LP_DIR . 'templates/' . $slug . '/body.html';
    if ( ! file_exists( $body_file ) ) {
        return '';
    }

    $html     = file_get_contents( $body_file ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
    $settings = faveni_lp_get_settings();

    // Substitui placeholder de assets pela URL real (logos PNG leves cacheados)
    $asset_base = untrailingslashit( FAVENI_LP_URL . 'assets' );
    $html       = str_replace( '{{ASSET_URL}}', esc_url( $asset_base ), $html );

    // Substitui placeholders {{WP_MEDIA_ID}} pela URL real da Biblioteca de Mídia do WordPress
    if ( false !== strpos( $html, '{{WP_MEDIA_' ) ) {
        $html = preg_replace_callback(
            '/\{\{WP_MEDIA_(\d+)\}\}/',
            function ( $m ) use ( $asset_base ) {
                $id  = absint( $m[1] );
                $url = wp_get_attachment_image_url( $id, 'large' );
                if ( ! $url ) {
                    $url = wp_get_attachment_url( $id );
                }
                if ( ! $url ) {
                    $url = $asset_base . '/img/card-instituicao-2027.jpg';
                }
                return esc_url( $url );
            },
            $html
        );
    }

    // Aplica links reais de Política de Privacidade e Termos de Uso (LGPD)
    if ( ! empty( $settings['privacy_url'] ) ) {
        $html = str_replace(
            '<a href="#">Políticas de Privacidade</a>',
            '<a href="' . esc_url( $settings['privacy_url'] ) . '" target="_blank" rel="noopener">Políticas de Privacidade</a>',
            $html
        );
    }
    if ( ! empty( $settings['terms_url'] ) ) {
        $html = str_replace(
            '<a href="#">Termos de Uso</a>',
            '<a href="' . esc_url( $settings['terms_url'] ) . '" target="_blank" rel="noopener">Termos de Uso</a>',
            $html
        );
    }

    // Se o CSS ainda não foi injetado no <head> (ex.: preview dinâmico no editor Elementor), injeta fallback seguro
    if ( faveni_lp_is_elementor_editor() ) {
        $css_file = FAVENI_LP_DIR . 'templates/' . $slug . '/style.min.css';
        if ( file_exists( $css_file ) ) {
            $css  = file_get_contents( $css_file ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
            $html = '<style>' . $css . '</style>' . $html;
        }
    }

    // Executa shortcodes internos (ex.: [elementor-template id="3641"])
    return do_shortcode( $html );
} );

if ( is_admin() ) {
    require_once FAVENI_LP_DIR . 'includes/admin-page.php';
}

/**
 * Usa template Canvas limpo automaticamente em páginas com [faveni_lp]
 * (remove cabeçalho/menu/título/rodapé do tema WordPress sem precisar do Elementor Canvas).
 */
add_filter( 'template_include', function ( $template ) {
    if ( is_admin() || faveni_lp_is_elementor_editor() ) {
        return $template;
    }
    $slug = faveni_lp_detect_current_slug();
    if ( '' !== $slug ) {
        $canvas = FAVENI_LP_DIR . 'includes/canvas-template.php';
        if ( file_exists( $canvas ) ) {
            return $canvas;
        }
    }
    return $template;
}, 99 );
