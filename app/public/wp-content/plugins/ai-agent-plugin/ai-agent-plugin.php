<?php
/**
 * Plugin Name: AI Agent Web App
 * Description: Mini web app (register/login/ask AI) integrated with Node.js backend
 * Version: 1.0
 */

if (!defined('ABSPATH')) exit;

function ai_agent_enqueue_scripts() {
    wp_enqueue_style('ai-agent-style', plugin_dir_url(__FILE__) . 'assets/styles.css');
    wp_enqueue_script('ai-agent-script', plugin_dir_url(__FILE__) . 'assets/app.js', [], false, true);

    // Pasamos el endpoint del backend al script JS
    wp_localize_script('ai-agent-script', 'AI_AGENT_CONFIG', [
        'API_URL' => 'http://localhost:8000' // tu backend Node
    ]);
}
add_action('wp_enqueue_scripts', 'ai_agent_enqueue_scripts');

// Shortcode [ai_agent_app]
function ai_agent_render_app() {
    ob_start();
    include plugin_dir_path(__FILE__) . 'templates/app.html';
    return ob_get_clean();
}
add_shortcode('ai_agent_app', 'ai_agent_render_app');

