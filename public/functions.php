<?php
/**
 * TFS Electrical Engineering & Construction Company Ltd.
 * WordPress Backend Functions
 * 
 * This file provides the WordPress backend integration for the TFS website.
 * Upload this file to your WordPress theme root directory.
 * 
 * @package TFS_Electrical
 * @version 1.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// ============================================
// THEME SETUP
// ============================================

add_action('after_setup_theme', 'tfs_setup');
function tfs_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('customize-selective-refresh-widgets');
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'tfs-electrical'),
        'footer'  => __('Footer Menu', 'tfs-electrical'),
    ));
    
    // Set content width
    if (!isset($content_width)) {
        $content_width = 1400;
    }
}

// ============================================
// ENQUEUE SCRIPTS AND STYLES
// ============================================

add_action('wp_enqueue_scripts', 'tfs_enqueue_assets');
function tfs_enqueue_assets() {
    // Theme stylesheet
    wp_enqueue_style('tfs-style', get_stylesheet_uri(), array(), '1.0.0');
    
    // Google Fonts
    wp_enqueue_style('tfs-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Montserrat:wght@400;500;600;700&display=swap', array(), null);
    
    // React app assets (built files)
    $asset_manifest = get_template_directory() . '/dist/assets/';
    if (file_exists($asset_manifest)) {
        // Main JS
        wp_enqueue_script('tfs-react', get_template_directory_uri() . '/dist/assets/index.js', array(), '1.0.0', true);
        // Main CSS
        wp_enqueue_style('tfs-react-css', get_template_directory_uri() . '/dist/assets/index.css', array(), '1.0.0');
    }
}

// ============================================
// CUSTOM POST TYPES
// ============================================

// Services Post Type
add_action('init', 'tfs_register_services_post_type');
function tfs_register_services_post_type() {
    $labels = array(
        'name'                  => __('Services', 'tfs-electrical'),
        'singular_name'         => __('Service', 'tfs-electrical'),
        'menu_name'             => __('Services', 'tfs-electrical'),
        'add_new'               => __('Add New Service', 'tfs-electrical'),
        'add_new_item'          => __('Add New Service', 'tfs-electrical'),
        'edit_item'             => __('Edit Service', 'tfs-electrical'),
        'new_item'              => __('New Service', 'tfs-electrical'),
        'view_item'             => __('View Service', 'tfs-electrical'),
        'search_items'          => __('Search Services', 'tfs-electrical'),
        'not_found'             => __('No services found', 'tfs-electrical'),
        'not_found_in_trash'    => __('No services found in Trash', 'tfs-electrical'),
    );
    
    $args = array(
        'labels'                => $labels,
        'public'                => true,
        'publicly_queryable'    => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_icon'             => 'dashicons-admin-tools',
        'query_var'             => true,
        'rewrite'               => array('slug' => 'service'),
        'capability_type'       => 'post',
        'has_archive'           => true,
        'hierarchical'          => false,
        'menu_position'         => 5,
        'supports'              => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'show_in_rest'          => true,
    );
    
    register_post_type('tfs_service', $args);
}

// Products Post Type
add_action('init', 'tfs_register_products_post_type');
function tfs_register_products_post_type() {
    $labels = array(
        'name'                  => __('Products', 'tfs-electrical'),
        'singular_name'         => __('Product', 'tfs-electrical'),
        'menu_name'             => __('Products', 'tfs-electrical'),
        'add_new'               => __('Add New Product', 'tfs-electrical'),
        'add_new_item'          => __('Add New Product', 'tfs-electrical'),
        'edit_item'             => __('Edit Product', 'tfs-electrical'),
        'new_item'              => __('New Product', 'tfs-electrical'),
        'view_item'             => __('View Product', 'tfs-electrical'),
        'search_items'          => __('Search Products', 'tfs-electrical'),
        'not_found'             => __('No products found', 'tfs-electrical'),
        'not_found_in_trash'    => __('No products found in Trash', 'tfs-electrical'),
    );
    
    $args = array(
        'labels'                => $labels,
        'public'                => true,
        'publicly_queryable'    => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_icon'             => 'dashicons-cart',
        'query_var'             => true,
        'rewrite'               => array('slug' => 'product'),
        'capability_type'       => 'post',
        'has_archive'           => true,
        'hierarchical'          => false,
        'menu_position'         => 6,
        'supports'              => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'show_in_rest'          => true,
    );
    
    register_post_type('tfs_product', $args);
}

// Projects Post Type
add_action('init', 'tfs_register_projects_post_type');
function tfs_register_projects_post_type() {
    $labels = array(
        'name'                  => __('Projects', 'tfs-electrical'),
        'singular_name'         => __('Project', 'tfs-electrical'),
        'menu_name'             => __('Projects', 'tfs-electrical'),
        'add_new'               => __('Add New Project', 'tfs-electrical'),
        'add_new_item'          => __('Add New Project', 'tfs-electrical'),
        'edit_item'             => __('Edit Project', 'tfs-electrical'),
        'new_item'              => __('New Project', 'tfs-electrical'),
        'view_item'             => __('View Project', 'tfs-electrical'),
        'search_items'          => __('Search Projects', 'tfs-electrical'),
        'not_found'             => __('No projects found', 'tfs-electrical'),
        'not_found_in_trash'    => __('No projects found in Trash', 'tfs-electrical'),
    );
    
    $args = array(
        'labels'                => $labels,
        'public'                => true,
        'publicly_queryable'    => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_icon'             => 'dashicons-hammer',
        'query_var'             => true,
        'rewrite'               => array('slug' => 'project'),
        'capability_type'       => 'post',
        'has_archive'           => true,
        'hierarchical'          => false,
        'menu_position'         => 7,
        'supports'              => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'show_in_rest'          => true,
    );
    
    register_post_type('tfs_project', $args);
}

// Testimonials Post Type
add_action('init', 'tfs_register_testimonials_post_type');
function tfs_register_testimonials_post_type() {
    $labels = array(
        'name'                  => __('Testimonials', 'tfs-electrical'),
        'singular_name'         => __('Testimonial', 'tfs-electrical'),
        'menu_name'             => __('Testimonials', 'tfs-electrical'),
        'add_new'               => __('Add New Testimonial', 'tfs-electrical'),
        'add_new_item'          => __('Add New Testimonial', 'tfs-electrical'),
        'edit_item'             => __('Edit Testimonial', 'tfs-electrical'),
        'new_item'              => __('New Testimonial', 'tfs-electrical'),
        'view_item'             => __('View Testimonial', 'tfs-electrical'),
        'search_items'          => __('Search Testimonials', 'tfs-electrical'),
        'not_found'             => __('No testimonials found', 'tfs-electrical'),
        'not_found_in_trash'    => __('No testimonials found in Trash', 'tfs-electrical'),
    );
    
    $args = array(
        'labels'                => $labels,
        'public'                => true,
        'publicly_queryable'    => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_icon'             => 'dashicons-format-quote',
        'query_var'             => true,
        'rewrite'               => array('slug' => 'testimonial'),
        'capability_type'       => 'post',
        'has_archive'           => false,
        'hierarchical'          => false,
        'menu_position'         => 8,
        'supports'              => array('title', 'editor', 'thumbnail', 'custom-fields'),
        'show_in_rest'          => true,
    );
    
    register_post_type('tfs_testimonial', $args);
}

// ============================================
// TAXONOMIES
// ============================================

// Product Categories
add_action('init', 'tfs_register_product_categories');
function tfs_register_product_categories() {
    $labels = array(
        'name'          => __('Product Categories', 'tfs-electrical'),
        'singular_name' => __('Product Category', 'tfs-electrical'),
    );
    
    $args = array(
        'labels'        => $labels,
        'hierarchical'  => true,
        'public'        => true,
        'show_ui'       => true,
        'show_in_rest'  => true,
        'rewrite'       => array('slug' => 'product-category'),
    );
    
    register_taxonomy('tfs_product_cat', array('tfs_product'), $args);
}

// Service Categories
add_action('init', 'tfs_register_service_categories');
function tfs_register_service_categories() {
    $labels = array(
        'name'          => __('Service Categories', 'tfs-electrical'),
        'singular_name' => __('Service Category', 'tfs-electrical'),
    );
    
    $args = array(
        'labels'        => $labels,
        'hierarchical'  => true,
        'public'        => true,
        'show_ui'       => true,
        'show_in_rest'  => true,
        'rewrite'       => array('slug' => 'service-category'),
    );
    
    register_taxonomy('tfs_service_cat', array('tfs_service'), $args);
}

// ============================================
// CUSTOM META BOXES
// ============================================

// Product Price Meta Box
add_action('add_meta_boxes', 'tfs_add_product_meta_boxes');
function tfs_add_product_meta_boxes() {
    add_meta_box(
        'tfs_product_price',
        __('Product Price', 'tfs-electrical'),
        'tfs_product_price_callback',
        'tfs_product',
        'side',
        'default'
    );
    
    add_meta_box(
        'tfs_product_sku',
        __('Product SKU', 'tfs-electrical'),
        'tfs_product_sku_callback',
        'tfs_product',
        'side',
        'default'
    );
    
    add_meta_box(
        'tfs_testimonial_details',
        __('Testimonial Details', 'tfs-electrical'),
        'tfs_testimonial_details_callback',
        'tfs_testimonial',
        'normal',
        'default'
    );
}

function tfs_product_price_callback($post) {
    wp_nonce_field('tfs_product_price_nonce', 'tfs_product_price_nonce');
    $price = get_post_meta($post->ID, '_tfs_product_price', true);
    echo '<label for="tfs_product_price">' . __('Price (GHS):', 'tfs-electrical') . '</label>';
    echo '<input type="number" id="tfs_product_price" name="tfs_product_price" value="' . esc_attr($price) . '" step="0.01" class="widefat" />';
}

function tfs_product_sku_callback($post) {
    wp_nonce_field('tfs_product_sku_nonce', 'tfs_product_sku_nonce');
    $sku = get_post_meta($post->ID, '_tfs_product_sku', true);
    echo '<label for="tfs_product_sku">' . __('SKU:', 'tfs-electrical') . '</label>';
    echo '<input type="text" id="tfs_product_sku" name="tfs_product_sku" value="' . esc_attr($sku) . '" class="widefat" />';
}

function tfs_testimonial_details_callback($post) {
    wp_nonce_field('tfs_testimonial_details_nonce', 'tfs_testimonial_details_nonce');
    $author_name = get_post_meta($post->ID, '_tfs_testimonial_author_name', true);
    $author_role = get_post_meta($post->ID, '_tfs_testimonial_author_role', true);
    $company = get_post_meta($post->ID, '_tfs_testimonial_company', true);
    
    echo '<p><label for="tfs_testimonial_author_name">' . __('Author Name:', 'tfs-electrical') . '</label>';
    echo '<input type="text" id="tfs_testimonial_author_name" name="tfs_testimonial_author_name" value="' . esc_attr($author_name) . '" class="widefat" /></p>';
    
    echo '<p><label for="tfs_testimonial_author_role">' . __('Author Role:', 'tfs-electrical') . '</label>';
    echo '<input type="text" id="tfs_testimonial_author_role" name="tfs_testimonial_author_role" value="' . esc_attr($author_role) . '" class="widefat" /></p>';
    
    echo '<p><label for="tfs_testimonial_company">' . __('Company:', 'tfs-electrical') . '</label>';
    echo '<input type="text" id="tfs_testimonial_company" name="tfs_testimonial_company" value="' . esc_attr($company) . '" class="widefat" /></p>';
}

// Save Meta Boxes
add_action('save_post', 'tfs_save_meta_boxes');
function tfs_save_meta_boxes($post_id) {
    // Price
    if (isset($_POST['tfs_product_price_nonce']) && wp_verify_nonce($_POST['tfs_product_price_nonce'], 'tfs_product_price_nonce')) {
        if (isset($_POST['tfs_product_price'])) {
            update_post_meta($post_id, '_tfs_product_price', sanitize_text_field($_POST['tfs_product_price']));
        }
    }
    
    // SKU
    if (isset($_POST['tfs_product_sku_nonce']) && wp_verify_nonce($_POST['tfs_product_sku_nonce'], 'tfs_product_sku_nonce')) {
        if (isset($_POST['tfs_product_sku'])) {
            update_post_meta($post_id, '_tfs_product_sku', sanitize_text_field($_POST['tfs_product_sku']));
        }
    }
    
    // Testimonial Details
    if (isset($_POST['tfs_testimonial_details_nonce']) && wp_verify_nonce($_POST['tfs_testimonial_details_nonce'], 'tfs_testimonial_details_nonce')) {
        if (isset($_POST['tfs_testimonial_author_name'])) {
            update_post_meta($post_id, '_tfs_testimonial_author_name', sanitize_text_field($_POST['tfs_testimonial_author_name']));
        }
        if (isset($_POST['tfs_testimonial_author_role'])) {
            update_post_meta($post_id, '_tfs_testimonial_author_role', sanitize_text_field($_POST['tfs_testimonial_author_role']));
        }
        if (isset($_POST['tfs_testimonial_company'])) {
            update_post_meta($post_id, '_tfs_testimonial_company', sanitize_text_field($_POST['tfs_testimonial_company']));
        }
    }
}

// ============================================
// REST API ENDPOINTS
// ============================================

add_action('rest_api_init', 'tfs_register_api_endpoints');
function tfs_register_api_endpoints() {
    // Products endpoint
    register_rest_route('tfs/v1', '/products', array(
        'methods'  => 'GET',
        'callback' => 'tfs_get_products_api',
        'permission_callback' => '__return_true',
    ));
    
    // Services endpoint
    register_rest_route('tfs/v1', '/services', array(
        'methods'  => 'GET',
        'callback' => 'tfs_get_services_api',
        'permission_callback' => '__return_true',
    ));
    
    // Testimonials endpoint
    register_rest_route('tfs/v1', '/testimonials', array(
        'methods'  => 'GET',
        'callback' => 'tfs_get_testimonials_api',
        'permission_callback' => '__return_true',
    ));
    
    // Projects endpoint
    register_rest_route('tfs/v1', '/projects', array(
        'methods'  => 'GET',
        'callback' => 'tfs_get_projects_api',
        'permission_callback' => '__return_true',
    ));
    
    // Contact form endpoint
    register_rest_route('tfs/v1', '/contact', array(
        'methods'  => 'POST',
        'callback' => 'tfs_handle_contact_form',
        'permission_callback' => '__return_true',
    ));
}

function tfs_get_products_api($request) {
    $args = array(
        'post_type'      => 'tfs_product',
        'posts_per_page' => -1,
        'post_status'    => 'publish',
    );
    
    $category = $request->get_param('category');
    if ($category) {
        $args['tax_query'] = array(
            array(
                'taxonomy' => 'tfs_product_cat',
                'field'    => 'slug',
                'terms'    => $category,
            ),
        );
    }
    
    $query = new WP_Query($args);
    $products = array();
    
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            $products[] = array(
                'id'          => get_the_ID(),
                'name'        => get_the_title(),
                'description' => get_the_excerpt(),
                'content'     => get_the_content(),
                'price'       => get_post_meta(get_the_ID(), '_tfs_product_price', true),
                'sku'         => get_post_meta(get_the_ID(), '_tfs_product_sku', true),
                'image'       => get_the_post_thumbnail_url(get_the_ID(), 'medium'),
                'category'    => wp_get_post_terms(get_the_ID(), 'tfs_product_cat', array('fields' => 'names')),
                'slug'        => get_post_field('post_name', get_the_ID()),
            );
        }
        wp_reset_postdata();
    }
    
    return new WP_REST_Response($products, 200);
}

function tfs_get_services_api() {
    $args = array(
        'post_type'      => 'tfs_service',
        'posts_per_page' => -1,
        'post_status'    => 'publish',
    );
    
    $query = new WP_Query($args);
    $services = array();
    
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            $services[] = array(
                'id'          => get_the_ID(),
                'title'       => get_the_title(),
                'description' => get_the_excerpt(),
                'content'     => get_the_content(),
                'image'       => get_the_post_thumbnail_url(get_the_ID(), 'medium'),
                'category'    => wp_get_post_terms(get_the_ID(), 'tfs_service_cat', array('fields' => 'names')),
                'slug'        => get_post_field('post_name', get_the_ID()),
            );
        }
        wp_reset_postdata();
    }
    
    return new WP_REST_Response($services, 200);
}

function tfs_get_testimonials_api() {
    $args = array(
        'post_type'      => 'tfs_testimonial',
        'posts_per_page' => -1,
        'post_status'    => 'publish',
    );
    
    $query = new WP_Query($args);
    $testimonials = array();
    
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            $testimonials[] = array(
                'id'          => get_the_ID(),
                'quote'       => get_the_content(),
                'author_name' => get_post_meta(get_the_ID(), '_tfs_testimonial_author_name', true),
                'author_role' => get_post_meta(get_the_ID(), '_tfs_testimonial_author_role', true),
                'company'     => get_post_meta(get_the_ID(), '_tfs_testimonial_company', true),
                'avatar'      => get_the_post_thumbnail_url(get_the_ID(), 'thumbnail'),
            );
        }
        wp_reset_postdata();
    }
    
    return new WP_REST_Response($testimonials, 200);
}

function tfs_get_projects_api() {
    $args = array(
        'post_type'      => 'tfs_project',
        'posts_per_page' => -1,
        'post_status'    => 'publish',
    );
    
    $query = new WP_Query($args);
    $projects = array();
    
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            $projects[] = array(
                'id'          => get_the_ID(),
                'title'       => get_the_title(),
                'description' => get_the_excerpt(),
                'content'     => get_the_content(),
                'image'       => get_the_post_thumbnail_url(get_the_ID(), 'medium'),
                'client'      => get_post_meta(get_the_ID(), '_tfs_project_client', true),
                'location'    => get_post_meta(get_the_ID(), '_tfs_project_location', true),
                'year'        => get_post_meta(get_the_ID(), '_tfs_project_year', true),
                'slug'        => get_post_field('post_name', get_the_ID()),
            );
        }
        wp_reset_postdata();
    }
    
    return new WP_REST_Response($projects, 200);
}

function tfs_handle_contact_form($request) {
    $params = $request->get_json_params();
    
    $name    = sanitize_text_field($params['name'] ?? '');
    $email   = sanitize_email($params['email'] ?? '');
    $phone   = sanitize_text_field($params['phone'] ?? '');
    $service = sanitize_text_field($params['service'] ?? '');
    $message = sanitize_textarea_field($params['message'] ?? '');
    
    if (empty($name) || empty($email) || empty($phone)) {
        return new WP_REST_Response(array('error' => 'Name, email, and phone are required.'), 400);
    }
    
    // Send email to admin
    $to      = get_option('admin_email');
    $subject = 'New Contact Form Submission - TFS Electrical';
    $body    = "Name: $name\nEmail: $email\nPhone: $phone\nService: $service\nMessage: $message";
    $headers = array('Content-Type: text/plain; charset=UTF-8', "Reply-To: $email");
    
    wp_mail($to, $subject, $body, $headers);
    
    // Save as post
    $post_id = wp_insert_post(array(
        'post_type'   => 'tfs_contact_lead',
        'post_title'  => "Lead from $name",
        'post_status' => 'private',
        'meta_input'  => array(
            '_tfs_lead_name'    => $name,
            '_tfs_lead_email'   => $email,
            '_tfs_lead_phone'   => $phone,
            '_tfs_lead_service' => $service,
            '_tfs_lead_message' => $message,
        ),
    ));
    
    return new WP_REST_Response(array('success' => true, 'message' => 'Thank you! We will contact you shortly.'), 200);
}

// ============================================
// CONTACT LEADS POST TYPE
// ============================================

add_action('init', 'tfs_register_contact_leads_post_type');
function tfs_register_contact_leads_post_type() {
    $labels = array(
        'name'                  => __('Contact Leads', 'tfs-electrical'),
        'singular_name'         => __('Contact Lead', 'tfs-electrical'),
        'menu_name'             => __('Contact Leads', 'tfs-electrical'),
    );
    
    $args = array(
        'labels'                => $labels,
        'public'                => false,
        'publicly_queryable'    => false,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_icon'             => 'dashicons-email-alt',
        'capability_type'       => 'post',
        'has_archive'           => false,
        'hierarchical'          => false,
        'menu_position'         => 9,
        'supports'              => array('title'),
        'show_in_rest'          => false,
    );
    
    register_post_type('tfs_contact_lead', $args);
}

// ============================================
// THEME CUSTOMIZER
// ============================================

add_action('customize_register', 'tfs_customize_register');
function tfs_customize_register($wp_customize) {
    // Company Info Section
    $wp_customize->add_section('tfs_company_info', array(
        'title'    => __('Company Information', 'tfs-electrical'),
        'priority' => 30,
    ));
    
    // Phone 1
    $wp_customize->add_setting('tfs_phone_1', array(
        'default'           => '0265 889 902',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('tfs_phone_1', array(
        'label'   => __('Primary Phone', 'tfs-electrical'),
        'section' => 'tfs_company_info',
        'type'    => 'text',
    ));
    
    // Phone 2
    $wp_customize->add_setting('tfs_phone_2', array(
        'default'           => '0249 665 665',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('tfs_phone_2', array(
        'label'   => __('Secondary Phone', 'tfs-electrical'),
        'section' => 'tfs_company_info',
        'type'    => 'text',
    ));
    
    // Address
    $wp_customize->add_setting('tfs_address', array(
        'default'           => 'Asokore Mampong, Kumasi, Ghana',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('tfs_address', array(
        'label'   => __('Office Address', 'tfs-electrical'),
        'section' => 'tfs_company_info',
        'type'    => 'text',
    ));
    
    // Email
    $wp_customize->add_setting('tfs_email', array(
        'default'           => 'info@tfselectrical.com',
        'sanitize_callback' => 'sanitize_email',
    ));
    $wp_customize->add_control('tfs_email', array(
        'label'   => __('Email Address', 'tfs-electrical'),
        'section' => 'tfs_company_info',
        'type'    => 'email',
    ));
    
    // Business Hours
    $wp_customize->add_setting('tfs_hours', array(
        'default'           => 'Mon - Sat: 8:00 AM - 6:00 PM',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('tfs_hours', array(
        'label'   => __('Business Hours', 'tfs-electrical'),
        'section' => 'tfs_company_info',
        'type'    => 'text',
    ));
}

// ============================================
// ADMIN DASHBOARD WIDGET
// ============================================

add_action('wp_dashboard_setup', 'tfs_add_dashboard_widget');
function tfs_add_dashboard_widget() {
    wp_add_dashboard_widget(
        'tfs_dashboard_widget',
        __('TFS Electrical - Quick Stats', 'tfs-electrical'),
        'tfs_dashboard_widget_callback'
    );
}

function tfs_dashboard_widget_callback() {
    $products_count    = wp_count_posts('tfs_product')->publish;
    $services_count    = wp_count_posts('tfs_service')->publish;
    $projects_count    = wp_count_posts('tfs_project')->publish;
    $testimonials_count = wp_count_posts('tfs_testimonial')->publish;
    $leads_count       = wp_count_posts('tfs_contact_lead')->private;
    
    echo '<ul>';
    echo '<li><strong>Products:</strong> ' . esc_html($products_count) . '</li>';
    echo '<li><strong>Services:</strong> ' . esc_html($services_count) . '</li>';
    echo '<li><strong>Projects:</strong> ' . esc_html($projects_count) . '</li>';
    echo '<li><strong>Testimonials:</strong> ' . esc_html($testimonials_count) . '</li>';
    echo '<li><strong>Contact Leads:</strong> ' . esc_html($leads_count) . '</li>';
    echo '</ul>';
    
    echo '<p><a href="' . esc_url(admin_url('edit.php?post_type=tfs_contact_lead')) . '">View Contact Leads</a></p>';
}

// ============================================
// SECURITY HEADERS
// ============================================

add_action('send_headers', 'tfs_security_headers');
function tfs_security_headers() {
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: SAMEORIGIN');
    header('X-XSS-Protection: 1; mode=block');
    header('Referrer-Policy: strict-origin-when-cross-origin');
}

// ============================================
// DISABLE EMOJI SCRIPTS
// ============================================

add_action('init', 'tfs_disable_emojis');
function tfs_disable_emojis() {
    remove_action('wp_head', 'print_emoji_detection_script', 7);
    remove_action('admin_print_scripts', 'print_emoji_detection_script');
    remove_action('wp_print_styles', 'print_emoji_styles');
    remove_action('admin_print_styles', 'print_emoji_styles');
}

// ============================================
// THEME VERSION
// ============================================

define('TFS_THEME_VERSION', '1.0.0');
