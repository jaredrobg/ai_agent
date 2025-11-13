<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the web site, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * Localized language
 * * ABSPATH
 *
 * @link https://wordpress.org/support/article/editing-wp-config-php/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'local' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', 'root' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',          'h|TS`8uEIwU)T`S43DDB;jU<u,qaimu+PNR`Q:bH`# iX8N3f?K6MvdZXb:%$G|{' );
define( 'SECURE_AUTH_KEY',   '6dL7>/mwB%je{.[xXyqB=3S4O~x2m$[)q$cx>T#+~!L4JzCT8%DS>8;r2=lk}w6&' );
define( 'LOGGED_IN_KEY',     '402pOBD2nJa{FV}HQ^Do;ye6*~8U3NadhZU,Li6E{X7@BAz#3)i:L1X8E%j<PHpl' );
define( 'NONCE_KEY',         'U~>afjKmR2iBl*VBmDLxu/OtL<=M0>>OL%4{_;P:|W-(0-M/IZBj#w i-J?r=<>n' );
define( 'AUTH_SALT',         '.CD&mlm*fznUpDGK3R,a1(I[!@rn)#gq=0?7:]~}`u+F89*H+Nto2@{5kx+)^eQ9' );
define( 'SECURE_AUTH_SALT',  '#@3>UYDk;Bu<8it$7 S>7`bc|Ck%Or%M#giNzc^I$w#xU5.i=))bE7!q&o:!wk: ' );
define( 'LOGGED_IN_SALT',    '8Ls/PnG-Dh,r;V,I9PR#R~/:i(8YcV|Jd)^?;Z..:[>4aSh>X=X 3ggL}D)^/Fq2' );
define( 'NONCE_SALT',        'E.s`us, K$KVG,N6?[.Qv +$)/5l#B.Q~8wrp[oCxz+O6L]QSwOQ1Rqhx8x#OU#-' );
define( 'WP_CACHE_KEY_SALT', '0I>h+JBW6t)~mGS^,$P**Ca{]iaW&J71YrPw=_Jtc-Y5M[A|.G^FPO%ftTc,G.!S' );


/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix = 'wp_';


/* Add any custom values between this line and the "stop editing" line. */



/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://wordpress.org/support/article/debugging-in-wordpress/
 */
if ( ! defined( 'WP_DEBUG' ) ) {
	define( 'WP_DEBUG', false );
}

define( 'WP_ENVIRONMENT_TYPE', 'local' );
/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
