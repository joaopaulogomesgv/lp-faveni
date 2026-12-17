<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Registra menu próprio "Faveni LPs" no painel do WordPress.
 */
add_action( 'admin_menu', function () {
    add_menu_page(
        'Faveni LPs — Shortcodes & Performance',
        'Faveni LPs',
        'edit_pages',
        'faveni-lp-engine',
        'faveni_lp_render_admin_page',
        'dashicons-welcome-learn-more',
        26
    );
} );

/**
 * Encontra páginas do WordPress que já utilizam cada shortcode [faveni_lp ...].
 */
function faveni_lp_find_usage_map() {
    global $wpdb;
    $map = array();

    $rows = $wpdb->get_results(
        "SELECT p.ID, p.post_title, p.post_status, p.post_content, pm.meta_value AS el_data
         FROM {$wpdb->posts} p
         LEFT JOIN {$wpdb->postmeta} pm ON pm.post_id = p.ID AND pm.meta_key = '_elementor_data'
         WHERE p.post_type IN ('page', 'post')
           AND p.post_status IN ('publish', 'draft', 'private', 'pending')
           AND (p.post_content LIKE '%faveni_lp%' OR pm.meta_value LIKE '%faveni_lp%')"
    );

    if ( ! $rows ) {
        return $map;
    }

    foreach ( $rows as $row ) {
        $blob = (string) $row->post_content . ' ' . (string) $row->el_data;
        if ( preg_match_all( '/\[faveni_lp\b[^\]]*(?:slug|curso)\s*=\s*(?:["\']|&quot;|\\\\")([a-z0-9\-]+)(?:["\']|&quot;|\\\\")/i', $blob, $matches ) ) {
            foreach ( array_unique( $matches[1] ) as $slug ) {
                $slug = sanitize_key( $slug );
                $map[ $slug ][] = array(
                    'id'     => (int) $row->ID,
                    'title'  => $row->post_title ? $row->post_title : '(Sem título #' . $row->ID . ')',
                    'status' => $row->post_status,
                    'view'   => get_permalink( $row->ID ),
                    'edit'   => admin_url( 'post.php?post=' . (int) $row->ID . '&action=elementor' ),
                );
            }
        }
    }

    return $map;
}

/**
 * Renderiza a página administrativa com abas: Shortcodes e Performance & LGPD.
 */
function faveni_lp_render_admin_page() {
    if ( ! current_user_can( 'edit_pages' ) ) {
        return;
    }

    $tab      = isset( $_GET['tab'] ) ? sanitize_key( wp_unslash( $_GET['tab'] ) ) : 'shortcodes'; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
    $settings = faveni_lp_get_settings();
    $saved    = false;

    if ( 'POST' === $_SERVER['REQUEST_METHOD'] && isset( $_POST['faveni_lp_nonce'] ) ) {
        if ( current_user_can( 'manage_options' ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['faveni_lp_nonce'] ) ), 'faveni_lp_save_settings' ) ) {
            $new_settings = array(
                'clean_assets'  => isset( $_POST['clean_assets'] ) ? 1 : 0,
                'remove_emojis' => isset( $_POST['remove_emojis'] ) ? 1 : 0,
                'lgpd_banner'   => isset( $_POST['lgpd_banner'] ) ? 1 : 0,
                'privacy_url'   => isset( $_POST['privacy_url'] ) ? esc_url_raw( wp_unslash( $_POST['privacy_url'] ) ) : '',
                'terms_url'     => isset( $_POST['terms_url'] ) ? esc_url_raw( wp_unslash( $_POST['terms_url'] ) ) : '',
                'bf_deadline'   => isset( $_POST['bf_deadline'] ) ? sanitize_text_field( wp_unslash( $_POST['bf_deadline'] ) ) : '',
            );
            update_option( FAVENI_LP_OPTION, $new_settings );
            $settings = faveni_lp_get_settings();
            $saved    = true;
        }
    }

    $catalog = faveni_lp_get_catalog();
    $usage   = faveni_lp_find_usage_map();
    ?>
    <div class="wrap faveni-lp-admin">
        <style>
            .faveni-lp-admin { max-width: 1180px; }
            .faveni-lp-header {
                background: linear-gradient(135deg, #0f3521 0%, #14472c 100%);
                color: #fdf6ec;
                padding: 22px 26px;
                border-radius: 12px;
                margin: 16px 0 20px;
                border-bottom: 4px solid #c9a13f;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 16px;
            }
            .faveni-lp-header h1 { color: #fff; margin: 0 0 4px; font-size: 22px; padding: 0; }
            .faveni-lp-header p { color: rgba(253,246,236,.82); margin: 0; font-size: 13px; }
            .faveni-lp-badge {
                background: rgba(201,161,63,.18);
                border: 1px solid rgba(201,161,63,.55);
                color: #f3d67a;
                padding: 6px 12px;
                border-radius: 999px;
                font-weight: 700;
                font-size: 12px;
            }
            .faveni-sc-box {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: #f6f7f7;
                border: 1px solid #dcdcde;
                border-radius: 6px;
                padding: 4px 8px;
            }
            .faveni-sc-box code { background: none; padding: 0; font-size: 12.5px; color: #0f3521; font-weight: 600; }
            .faveni-copy-btn {
                background: #1a9e4d;
                color: #fff;
                border: none;
                border-radius: 4px;
                padding: 4px 10px;
                font-size: 11.5px;
                font-weight: 600;
                cursor: pointer;
            }
            .faveni-copy-btn:hover { background: #158a43; }
            .faveni-copy-btn.copied { background: #0f3521; }
            .faveni-cat {
                display: inline-block;
                padding: 2px 8px;
                border-radius: 999px;
                font-size: 11px;
                font-weight: 600;
                background: #e9f6ee;
                color: #0f3521;
            }
            .faveni-howto {
                background: #fff;
                border: 1px solid #dcdcde;
                border-left: 4px solid #1a9e4d;
                border-radius: 8px;
                padding: 14px 18px;
                margin-bottom: 18px;
            }
            .faveni-howto ol { margin: 8px 0 0 18px; }
            .faveni-howto li { margin-bottom: 4px; }
            .faveni-card {
                background: #fff;
                border: 1px solid #dcdcde;
                border-radius: 10px;
                padding: 22px 24px;
                margin-top: 16px;
            }
            .faveni-usage-pill {
                display: inline-block;
                margin: 2px 4px 2px 0;
                padding: 3px 8px;
                background: #f0f6fc;
                border: 1px solid #c5d9ed;
                border-radius: 4px;
                font-size: 12px;
            }
        </style>

        <div class="faveni-lp-header">
            <div>
                <h1>Faveni LP Engine</h1>
                <p>Shortcodes oficiais das Landing Pages otimizadas para Mobile, Elementor Pro e LGPD.</p>
            </div>
            <span class="faveni-lp-badge">v<?php echo esc_html( FAVENI_LP_VERSION ); ?> · <?php echo count( $catalog ); ?> LPs prontas</span>
        </div>

        <h2 class="nav-tab-wrapper">
            <a href="<?php echo esc_url( admin_url( 'admin.php?page=faveni-lp-engine&tab=shortcodes' ) ); ?>" class="nav-tab <?php echo 'shortcodes' === $tab ? 'nav-tab-active' : ''; ?>">Shortcodes das LPs</a>
            <a href="<?php echo esc_url( admin_url( 'admin.php?page=faveni-lp-engine&tab=settings' ) ); ?>" class="nav-tab <?php echo 'settings' === $tab ? 'nav-tab-active' : ''; ?>">Performance &amp; LGPD</a>
        </h2>

        <?php if ( $saved ) : ?>
            <div class="notice notice-success is-dismissible"><p><strong>Configurações salvas!</strong> Lembre-se de limpar o cache da Cloudflare se alterou alguma opção.</p></div>
        <?php endif; ?>

        <?php if ( 'settings' === $tab ) : ?>
            <div class="faveni-card">
                <form method="post">
                    <?php wp_nonce_field( 'faveni_lp_save_settings', 'faveni_lp_nonce' ); ?>
                    <table class="form-table" role="presentation">
                        <tr>
                            <th scope="row">Otimização de Carregamento</th>
                            <td>
                                <label>
                                    <input type="checkbox" name="clean_assets" value="1" <?php checked( 1, (int) $settings['clean_assets'] ); ?>>
                                    <strong>Remover CSS/JS desnecessários do WordPress/Gutenberg/Tema nas LPs</strong>
                                </label>
                                <p class="description">Remove <code>block-library</code>, <code>global-styles</code> e CSS do Hello Theme apenas nas páginas que usam o shortcode <code>[faveni_lp]</code>. Mantém 100% intactos o Elementor Pro, Popups, Formulários (<code>admin-ajax.php</code>) e UTMs.</p>
                                <br>
                                <label>
                                    <input type="checkbox" name="remove_emojis" value="1" <?php checked( 1, (int) $settings['remove_emojis'] ); ?>>
                                    Remover script de Emojis do WordPress nas LPs
                                </label>
                            </td>
                        </tr>
                        <tr>
                            <th scope="row">LGPD &amp; Consent Mode v2</th>
                            <td>
                                <label>
                                    <input type="checkbox" name="lgpd_banner" value="1" <?php checked( 1, (int) $settings['lgpd_banner'] ); ?>>
                                    <strong>Ativar banner leve de consentimento LGPD nas LPs</strong>
                                </label>
                                <p class="description">Carregado com <code>defer</code> (zero CLS), registra escolha em <code>localStorage</code> e envia atualização automática ao Google Consent Mode v2 (<code>gtag</code> / <code>dataLayer</code>).</p>
                            </td>
                        </tr>
                        <tr>
                            <th scope="row"><label for="privacy_url">URL da Política de Privacidade</label></th>
                            <td>
                                <input type="url" id="privacy_url" name="privacy_url" class="regular-text" value="<?php echo esc_attr( $settings['privacy_url'] ); ?>" placeholder="https://favenimatriculas.com.br/politica-de-privacidade/">
                                <p class="description">Aplicada automaticamente no rodapé de todas as LPs e no banner LGPD.</p>
                            </td>
                        </tr>
                        <tr>
                            <th scope="row"><label for="terms_url">URL dos Termos de Uso</label></th>
                            <td>
                                <input type="url" id="terms_url" name="terms_url" class="regular-text" value="<?php echo esc_attr( $settings['terms_url'] ); ?>" placeholder="https://favenimatriculas.com.br/termos-de-uso/">
                            </td>
                        </tr>
                        <tr>
                            <th scope="row"><label for="bf_deadline">Prazo Black Friday (Opcional)</label></th>
                            <td>
                                <input type="text" id="bf_deadline" name="bf_deadline" class="regular-text" value="<?php echo esc_attr( $settings['bf_deadline'] ); ?>" placeholder="2026-11-30T23:59:59-03:00">
                                <p class="description">Formato ISO com fuso de Brasília (<code>AAAA-MM-DDTHH:MM:SS-03:00</code>). Deixe vazio para usar o prazo padrão do template.</p>
                            </td>
                        </tr>
                    </table>
                    <?php submit_button( 'Salvar Configurações' ); ?>
                </form>
            </div>
        <?php else : ?>
            <div class="faveni-howto" style="margin-top:16px;">
                <strong>Como usar no Elementor (em 3 passos):</strong>
                <ol>
                    <li>Crie ou abra a página no <strong>Elementor</strong> e defina o layout da página como <strong>Elementor Canvas</strong> (engrenagem no canto inferior esquerdo → Layout da Página).</li>
                    <li>Arraste o widget <strong>Shortcode</strong> para a página e cole o shortcode da tabela abaixo.</li>
                    <li>Clique em <strong>Publicar</strong> e faça <strong>Limpar tudo (Purge Cache)</strong> na Cloudflare. Os Popups do Elementor Pro funcionam automaticamente!</li>
                </ol>
            </div>

            <table class="wp-list-table widefat fixed striped">
                <thead>
                    <tr>
                        <th style="width:26%;">Landing Page</th>
                        <th style="width:30%;">Shortcode (1 clique para copiar)</th>
                        <th style="width:12%;">Popup ID</th>
                        <th style="width:32%;">Páginas usando este shortcode</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ( $catalog as $slug => $lp ) :
                        $sc = '[faveni_lp slug="' . $slug . '"]';
                        ?>
                        <tr>
                            <td>
                                <strong><?php echo esc_html( $lp['title'] ); ?></strong><br>
                                <span class="faveni-cat"><?php echo esc_html( $lp['category'] ); ?></span>
                                <p class="description" style="margin:4px 0 0;"><?php echo esc_html( $lp['notes'] ); ?></p>
                            </td>
                            <td>
                                <div class="faveni-sc-box">
                                    <code><?php echo esc_html( $sc ); ?></code>
                                    <button type="button" class="faveni-copy-btn" data-sc="<?php echo esc_attr( $sc ); ?>">Copiar</button>
                                </div>
                            </td>
                            <td>
                                <?php if ( ! empty( $lp['popup_id'] ) ) : ?>
                                    <code>#<?php echo (int) $lp['popup_id']; ?></code>
                                <?php else : ?>
                                    <span style="color:#787c82;">—</span>
                                <?php endif; ?>
                            </td>
                            <td>
                                <?php if ( ! empty( $usage[ $slug ] ) ) : ?>
                                    <?php foreach ( $usage[ $slug ] as $u ) : ?>
                                        <span class="faveni-usage-pill">
                                            <strong><?php echo esc_html( $u['title'] ); ?></strong>
                                            — <a href="<?php echo esc_url( $u['edit'] ); ?>">Elementor</a>
                                            | <a href="<?php echo esc_url( $u['view'] ); ?>" target="_blank" rel="noopener">Ver</a>
                                        </span>
                                    <?php endforeach; ?>
                                <?php else : ?>
                                    <span style="color:#787c82;">Ainda não inserido em nenhuma página</span>
                                <?php endif; ?>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>

            <script>
            document.querySelectorAll('.faveni-copy-btn').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    var sc = btn.getAttribute('data-sc');
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(sc);
                    } else {
                        var ta = document.createElement('textarea');
                        ta.value = sc;
                        document.body.appendChild(ta);
                        ta.select();
                        document.execCommand('copy');
                        document.body.removeChild(ta);
                    }
                    btn.textContent = 'Copiado!';
                    btn.classList.add('copied');
                    setTimeout(function() {
                        btn.textContent = 'Copiar';
                        btn.classList.remove('copied');
                    }, 1800);
                });
            });
            </script>
        <?php endif; ?>
    </div>
    <?php
}
