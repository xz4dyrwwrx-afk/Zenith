// Catalogue embarqué (J2000). Étoiles : id RA(h) Déc(°) magnitude indice B-V
const CONST_RAW = `UMa|Grande Ourse|a 11.062 61.751 1.79 1.07;b 11.031 56.382 2.37 -.02;g 11.897 53.695 2.44 0;d 12.257 57.033 3.31 .08;e 12.9 55.96 1.77 -.02;z 13.399 54.925 2.27 .02;h 13.792 49.313 1.86 -.19;i 8.987 48.042 3.14 .19;k 9.06 47.157 3.6 0;th 9.548 51.677 3.17 .46;o 8.504 60.718 3.36 .84;up 9.85 59.039 3.8 .28;ps 11.161 44.499 3.01 1.14;mu 10.372 41.499 3.05 1.59;la 10.285 42.914 3.45 .03;nu 11.308 33.094 3.48 1.4;xi 11.303 31.529 3.79 .59;ch 11.767 47.779 3.71 1.18;23 9.525 63.062 3.67 .33|h-z-e-d-a-b-g-d,a-23-o-up-b,up-th-i-k,g-ch-ps-mu-la,ch-nu-xi
UMi|Petite Ourse|a 2.53 89.264 2.02 .6;b 14.845 74.156 2.08 1.47;g 15.345 71.834 3.05 .05;d 17.537 86.586 4.36 .02;e 16.766 82.037 4.23 .89;z 15.734 77.795 4.32 .04;h 16.292 75.755 4.95 .37|a-d-e-z-b-g-h-z
Cas|Cassiopée|a .675 56.537 2.23 1.17;b .153 59.15 2.27 .34;g .945 60.717 2.47 -.15;d 1.43 60.235 2.68 .13;e 1.907 63.67 3.38 -.15;h .818 57.816 3.44 .57|b-a-g-d-e
Cep|Céphée|a 21.31 62.586 2.44 .22;b 21.478 70.561 3.23 -.22;g 23.656 77.632 3.21 1.03;d 22.486 58.415 3.95 .6;e 22.25 57.044 4.19 .28;z 22.181 58.201 3.35 1.57;i 22.828 66.2 3.52 1.05;h 20.755 61.839 3.43 .92;mu 21.725 58.78 4.08 2.35|a-b-g-i-d-z-mu-a,b-i,a-h
Dra|Dragon|a 14.073 64.376 3.65 -.05;b 17.507 52.301 2.79 .98;g 17.943 51.489 2.23 1.52;d 19.209 67.662 3.07 1;e 19.803 70.268 3.83 .89;z 17.146 65.715 3.17 -.12;h 16.4 61.514 2.74 .91;th 16.031 58.565 4.01 .52;i 15.415 58.966 3.29 1.16;k 12.558 69.788 3.87 -.13;la 11.523 69.331 3.84 1.62;xi 17.892 56.873 3.75 1.18;nu 17.536 55.184 4.9 .25;ch 18.351 72.733 3.57 .49|la-k-a-i-th-h-z-ch-e-d-xi-nu-b-g-xi
And|Andromède|a .14 29.09 2.06 -.11;d .655 30.861 3.27 1.28;b 1.162 35.62 2.06 1.58;g 2.065 42.33 2.1 1.37;mu .946 38.499 3.87 .13;nu .83 41.079 4.53 -.15|a-d-b-g,b-mu-nu
Peg|Pégase|a 23.079 15.205 2.49 -.04;b 23.063 28.083 2.42 1.67;g .221 15.184 2.83 -.23;e 21.736 9.875 2.39 1.53;z 22.691 10.831 3.4 -.09;th 22.17 6.198 3.53 .08;h 22.717 30.221 2.94 .86;mu 22.833 24.602 3.48 .93;la 22.776 23.566 3.95 1.07;i 22.117 25.345 3.76 .44|a-b-And.a-g-a-z-th-e,b-h,b-mu-la-i
Per|Persée|a 3.405 49.861 1.79 .48;b 3.136 40.957 2.12 -.05;g 3.08 53.506 2.93 .7;d 3.715 47.788 3.01 -.13;e 3.964 40.01 2.89 -.18;z 3.902 31.884 2.85 .12;h 2.845 55.896 3.76 1.68;xi 3.983 35.791 4.04 0;rh 3.086 38.84 3.39 1.65;k 3.158 44.857 3.8 .98|h-g-a-d-e-xi-z,a-k-b-rh
Tri|Triangle|a 1.885 29.579 3.41 .49;b 2.159 34.987 3 .14;g 2.289 33.847 4 .02|a-b-g-a
Ari|Bélier|a 2.12 23.462 2 1.15;b 1.911 20.808 2.64 .13;g 1.892 19.294 3.88 -.04;41 2.833 27.261 3.63 -.1|41-a-b-g
Tau|Taureau|a 4.599 16.509 .85 1.54;b 5.438 28.608 1.65 -.13;z 5.627 21.143 3 -.19;g 4.33 15.628 3.65 .99;d 4.382 17.543 3.76 .98;e 4.477 19.18 3.53 1.01;th 4.478 15.871 3.4 .18;la 4.011 12.49 3.47 -.12;h 3.791 24.105 2.87 -.09;27 3.819 24.053 3.63 -.09;17 3.748 24.113 3.7 -.11;20 3.763 24.368 3.87 -.07;23 3.772 23.948 4.18 -.06;19 3.753 24.467 4.3 -.11;o 3.414 9.029 3.6 .89|b-e-d-g-th-a-z,g-la-o
Aur|Cocher|a 5.278 45.998 .08 .8;b 5.992 44.947 1.9 .08;th 5.995 37.213 2.62 -.08;i 4.95 33.166 2.69 1.53;e 5.033 43.823 2.99 .54;h 5.108 41.234 3.17 -.18;z 5.041 41.076 3.75 1.22|a-b-th-Tau.b-i-h-e-a
Gem|Gémeaux|a 7.577 31.888 1.58 .03;b 7.755 28.026 1.14 1;g 6.629 16.399 1.93 0;d 7.335 21.982 3.53 .34;e 6.732 25.131 2.98 1.4;z 7.068 20.57 3.79 .79;h 6.248 22.507 3.28 1.6;mu 6.383 22.514 2.88 1.64;la 7.301 16.54 3.58 .11;k 7.741 24.398 3.57 .93;xi 6.755 12.896 3.36 .43;th 6.88 33.961 3.6 .1;ta 7.186 30.245 4.41 1.26;up 7.599 26.896 4.06 1.54|a-ta-e-mu-h,ta-th,b-up-d-z-g,d-la-xi,up-k
Ori|Orion|a 5.919 7.407 .45 1.85;b 5.242 -8.202 .13 -.03;g 5.419 6.35 1.64 -.22;d 5.533 -.299 2.23 -.22;e 5.604 -1.202 1.7 -.18;z 5.679 -1.943 1.77 -.21;k 5.796 -9.67 2.06 -.17;la 5.586 9.934 3.39 -.18;i 5.591 -5.91 2.77 -.24;p3 4.831 6.961 3.19 .45;p4 4.854 5.605 3.69 -.17;p5 4.904 2.441 3.72 -.18;p2 4.844 8.9 4.36 .01;p1 4.915 10.151 4.65 .08;mu 6.04 9.647 4.12 .16;xi 6.199 14.209 4.48 -.18;nu 6.126 14.768 4.42 -.17;ch 5.907 20.276 4.4 .59|a-g-d-b-k-z-a,d-e-z,a-la-g,a-mu-xi-ch,p1-p2-p3-p4-p5,g-p3
CMa|Grand Chien|a 6.752 -16.716 -1.46 0;b 6.378 -17.956 1.98 -.23;d 7.14 -26.393 1.84 .68;e 6.977 -28.972 1.5 -.21;h 7.402 -29.303 2.45 -.08;z 6.338 -30.063 3.02 -.19;o 7.05 -23.833 3.02 -.08;g 7.063 -15.633 4.12 -.11|b-a-o-d-e-z,d-h,a-g
CMi|Petit Chien|a 7.655 5.225 .38 .42;b 7.453 8.289 2.9 -.09|a-b
Lep|Lièvre|a 5.546 -17.822 2.58 .21;b 5.471 -20.759 2.84 .82;e 5.091 -22.371 3.19 1.46;mu 5.215 -16.206 3.31 -.11;g 5.741 -22.448 3.6 .47;d 5.855 -20.879 3.81 .99;z 5.783 -14.822 3.55 .1;h 5.94 -14.168 3.71 .33|a-b-e-mu-a-z-h,b-g-d
Mon|Licorne|a 7.687 -9.551 3.93 1.02;g 6.248 -6.275 3.98 1.32;b 6.481 -7.033 3.76 -.1|g-b
Col|Colombe|a 5.661 -34.074 2.65 -.12|
Pup|Poupe|z 8.06 -40.003 2.25 -.26;rh 8.126 -24.304 2.81 .43;pi 7.286 -37.097 2.7 1.62|pi-z-rh
Lyn|Lynx|a 9.351 34.392 3.13 1.55|
Cnc|Cancer|a 8.975 11.858 4.25 .14;b 8.275 9.186 3.52 1.48;d 8.745 18.154 3.94 1.08;g 8.721 21.469 4.66 .02;i 8.778 28.76 4.02 1.01|b-d-a,d-g-i
Leo|Lion|a 10.14 11.967 1.35 -.11;b 11.818 14.572 2.14 .09;g 10.333 19.842 2 1.15;d 11.235 20.524 2.56 .12;e 9.764 23.774 2.98 .8;z 10.278 23.417 3.44 .31;h 10.122 16.763 3.52 -.03;th 11.237 15.43 3.34 -.01;mu 9.879 26.007 3.88 1.22;o 9.686 9.892 3.52 .49|o-a-h-g-z-mu-e,g-d-b-th-a,th-d
Hya|Hydre|a 9.46 -8.659 1.98 1.44;d 8.628 5.704 4.16 0;e 8.78 6.419 3.38 .68;z 8.923 5.946 3.11 1;sg 8.646 3.341 4.44 1.21;h 8.72 3.399 4.3 -.2;th 9.239 2.314 3.88 -.06;i 9.664 -1.143 3.91 1.32;la 10.176 -12.354 3.61 1.01;mu 10.435 -16.836 3.81 1.48;nu 10.827 -16.194 3.11 1.25;xi 11.55 -31.858 3.54 .94;b 11.882 -33.908 4.28 -.1;g 13.315 -23.172 3 .92;pi 14.106 -26.682 3.27 1.12|sg-d-e-z-h-sg,z-th-i-a-la-mu-nu-xi-b-g-pi
Crv|Corbeau|b 12.573 -23.397 2.65 .89;g 12.263 -17.542 2.59 -.11;d 12.498 -16.515 2.95 -.05;e 12.169 -22.62 3 1.33|b-e-g-d-b
Vir|Vierge|a 13.42 -11.161 .98 -.23;g 12.694 -1.449 2.74 .36;d 12.927 3.397 3.38 1.58;e 13.036 10.959 2.83 .94;b 11.845 1.765 3.61 .55;h 12.332 -.667 3.89 .02;z 13.578 -.596 3.37 .11;th 13.166 -5.539 4.38 0;mu 14.718 -5.658 3.88 .38;i 14.267 -6.001 4.08 .52;ta 14.027 1.545 4.26 .1;109 14.771 1.893 3.72 0|b-h-g-th-a-i-mu,g-d-e,d-z-ta-109
CVn|Chiens de chasse|a 12.934 38.318 2.9 -.12;b 12.562 41.357 4.26 .59|a-b
Com|Chevelure de Bérénice|a 13.166 17.529 4.32 .45;b 13.198 27.878 4.26 .57;g 12.449 28.268 4.36 1.13|a-b-g
Boo|Bouvier|a 14.261 19.182 -.04 1.23;b 15.032 40.391 3.5 .97;g 14.535 38.308 3.03 .19;d 15.258 33.315 3.47 .95;e 14.75 27.074 2.37 .97;h 13.911 18.398 2.68 .58;rh 14.531 30.371 3.58 1.3;z 14.686 13.728 3.78 .05|h-a-e-d-b-g-rh-a-z
CrB|Couronne boréale|a 15.578 26.715 2.23 -.02;b 15.464 29.106 3.68 .28;g 15.712 26.296 3.84 0;th 15.549 31.359 4.14 -.13;d 15.827 26.068 4.63 .8;e 15.96 26.878 4.15 1.23|th-b-a-g-d-e
Her|Hercule|a 17.244 14.39 3.08 1.44;b 16.504 21.49 2.77 .94;g 16.365 19.153 3.75 .27;d 17.251 24.839 3.14 .08;e 17.005 30.926 3.92 -.01;z 16.688 31.603 2.81 .65;h 16.715 38.922 3.53 .92;pi 17.251 36.809 3.16 1.44;mu 17.774 27.721 3.42 .75;th 17.938 37.251 3.86 1.35;la 17.512 26.111 4.4 1.44;ta 16.329 46.313 3.9 -.15;i 17.658 46.006 3.8 -.18;rh 17.395 37.146 4.15 -.01;xi 17.963 29.248 3.7 .94;sg 16.568 42.437 4.2 -.01|e-z-h-pi-e-d-la-mu-xi,z-b-g,b-a,h-sg-ta,pi-rh-th-i
Lyr|Lyre|a 18.616 38.784 .03 0;b 18.835 33.363 3.5 0;g 18.982 32.69 3.25 -.05;z 18.746 37.605 4.34 .19;d 18.908 36.899 4.3 1.68|a-z-d-g-b-z
Cyg|Cygne|a 20.69 45.28 1.25 .09;b 19.512 27.96 3.08 1.13;g 20.371 40.257 2.23 .67;d 19.75 45.131 2.87 -.03;e 20.77 33.97 2.48 1.03;z 21.216 30.227 3.21 .99;h 19.938 35.083 3.89 1.02;i 19.495 51.73 3.76 .15;k 19.285 53.369 3.8 .95|a-g-h-b,k-i-d-g-e-z
Aql|Aigle|a 19.846 8.868 .77 .22;b 19.922 6.407 3.71 .86;g 19.771 10.613 2.72 1.51;d 19.425 3.115 3.36 .32;z 19.09 13.863 2.99 .01;th 20.188 -.821 3.23 -.07;la 19.104 -4.883 3.43 -.1;h 19.874 1.006 3.9 .8|g-a-b-h-th,z-a-d-la
Sge|Flèche|g 19.979 19.492 3.47 1.57;d 19.79 18.534 3.82 1.41;a 19.668 18.014 4.37 .78;b 19.684 17.476 4.37 1.05|g-d-a,d-b
Del|Dauphin|a 20.661 15.912 3.77 -.06;b 20.626 14.595 3.63 .44;g 20.777 16.124 3.87 1.04;d 20.724 15.075 4.43 .32;e 20.554 11.303 4.03 -.13|a-b-d-g-a,b-e
Oph|Ophiuchus|a 17.582 12.56 2.08 .15;b 17.725 4.567 2.77 1.16;d 16.239 -3.694 2.75 1.58;e 16.305 -4.693 3.24 .96;z 16.619 -10.567 2.56 .02;h 17.173 -15.725 2.43 .06;k 16.961 9.375 3.2 1.15;th 17.367 -25 3.27 -.22;la 16.515 1.984 3.82 .01;nu 17.984 -9.774 3.34 .99;g 17.798 2.707 3.75 .04|a-k-la-d-e-z-h-b-a,b-g-nu,h-th
Ser|Serpent|a 15.738 6.426 2.65 1.17;b 15.77 15.422 3.67 .06;g 15.941 15.662 3.85 .48;d 15.58 10.539 3.8 .26;e 15.847 4.478 3.71 .15;mu 15.827 -3.43 3.53 -.04;k 15.812 18.142 4.1 1.62;h 18.355 -2.899 3.26 .94;th 18.937 4.204 4.1 .17;xi 17.626 -15.399 3.54 .26|g-k-b-g,b-d-a-e-mu-Oph.d,Oph.h-xi-Oph.nu-h-th
Lib|Balance|a 14.848 -16.042 2.75 .15;b 15.283 -9.383 2.61 -.11;g 15.592 -14.79 3.91 1.01;sg 15.068 -25.282 3.29 1.7|sg-a-b-g-a
Sco|Scorpion|a 16.49 -26.432 .96 1.83;b 16.091 -19.805 2.62 -.07;d 16.006 -22.622 2.32 -.12;pi 15.981 -26.114 2.89 -.19;sg 16.353 -25.593 2.89 .13;ta 16.598 -28.216 2.82 -.25;e 16.836 -34.293 2.29 1.15;mu 16.865 -38.047 3.04 -.2;z 16.91 -42.361 3.62 1.37;h 17.203 -43.239 3.33 .41;th 17.622 -42.998 1.87 .4;i 17.793 -40.127 3.03 .51;k 17.708 -39.03 2.41 -.22;la 17.56 -37.104 1.63 -.22;up 17.513 -37.296 2.69 -.22|b-d-pi,d-sg-a-ta-e-mu-z-h-th-i-k-la-up
Sgr|Sagittaire|e 18.403 -34.385 1.85 -.03;d 18.35 -29.828 2.7 1.38;g 18.097 -30.424 2.99 1;la 18.466 -25.421 2.81 1.04;sg 18.921 -26.297 2.02 -.22;ph 18.761 -26.991 3.17 -.11;ta 19.116 -27.67 3.32 1.19;z 19.044 -29.88 2.6 .08;h 18.294 -36.762 3.11 1.56;mu 18.229 -21.059 3.86 .23;pi 19.163 -21.024 2.89 .35;xi 18.962 -21.107 3.5 1.18|g-d-e-g,d-la-ph-d,ph-z-e-h,ph-sg-ta-z,la-mu,sg-xi-pi
Cap|Capricorne|a 20.301 -12.545 3.57 .94;b 20.35 -14.781 3.08 .79;d 21.784 -16.127 2.87 .29;g 21.668 -16.662 3.68 .32;z 21.444 -22.411 3.74 1;th 21.099 -17.233 4.07 0;om 20.864 -26.919 4.11 1.64;ps 20.768 -25.271 4.14 .43;i 21.371 -16.835 4.28 .9|a-b-ps-om-z-d-g-i-th-b
Aqr|Verseau|a 22.096 -.32 2.96 .98;b 21.526 -5.571 2.91 .83;g 22.361 -1.387 3.84 -.05;z 22.481 -.02 3.65 .38;h 22.589 -.117 4.02 -.09;pi 22.421 1.377 4.66 -.03;d 22.911 -15.821 3.27 .05;la 22.877 -7.58 3.74 1.64;e 20.795 -9.496 3.77 0;ta 22.827 -13.593 4.01 1.57;th 22.281 -7.783 4.16 .98|e-b-a-g-z-h,g-pi-z,a-th-la-ta-d
PsA|Poisson austral|a 22.961 -29.622 1.16 .09|
Psc|Poissons|a 2.034 2.764 3.82 .03;g 23.286 3.282 3.69 .92;om 23.989 6.863 4.01 .42;i 23.666 5.626 4.13 .51;th 23.466 6.379 4.28 1.07;la 23.701 1.78 4.5 .2;k 23.449 1.256 4.94 .03;d .811 7.585 4.43 1.5;e 1.049 7.89 4.28 .96;h 1.525 15.346 3.62 .97;o 1.757 9.158 4.26 .96;nu 1.69 5.488 4.44 1.36;ta 1.194 30.09 4.5 1.09;up 1.324 27.264 4.76 .03|g-th-i-la-k-g,i-om-d-e-nu-a-o-h-up-ta
Cet|Baleine|a 3.038 4.09 2.53 1.64;b .727 -17.987 2.02 1.02;g 2.722 3.236 3.47 .09;d 2.658 .329 4.07 -.22;o 2.322 -2.978 6.5 1.5;z 1.858 -10.335 3.73 1.14;th 1.4 -8.183 3.6 1.06;h 1.143 -10.182 3.45 1.16;i .324 -8.824 3.56 1.22;ta 1.734 -15.937 3.5 .72|a-g-d-o-z-th-h-i-b-ta-z
Eri|Éridan|a 1.629 -57.237 .46 -.16;b 5.131 -5.086 2.79 .13;g 3.967 -13.509 2.95 1.59;d 3.721 -9.763 3.54 .92;e 3.549 -9.458 3.73 .88;nu 4.605 -3.353 3.93 -.21;o 4.198 -6.838 4.04 .33;h 2.94 -8.898 3.89 1.11|b-nu-o-g-d-e-h
Car|Carène|a 6.399 -52.696 -.74 .15|
Cen|Centaure|a 14.66 -60.834 -.27 .71;b 14.064 -60.373 .61 -.23|a-b
Cru|Croix du Sud|a 12.443 -63.099 .77 -.24;b 12.795 -59.689 1.25 -.23;g 12.519 -57.113 1.63 1.59;d 12.252 -58.749 2.8 -.19|a-g,b-d`;
// nom | distance (années-lumière) | type spectral | note
const STAR_INFO = {
'UMa.a':'Dubhé|123|K0 III|','UMa.b':'Merak|80|A1 V|Avec Dubhé, elle pointe vers la Polaire.','UMa.g':'Phecda|83|A0 V|','UMa.d':'Megrez|81|A3 V|','UMa.e':'Alioth|83|A1 III|','UMa.z':'Mizar|83|A2 V|Double avec Alcor, visible à l’œil nu.','UMa.h':'Alkaïd|104|B3 V|',
'UMi.a':'Polaire|430|F7 Ib|À moins de 1° du pôle céleste : le repère pour la mise en station.','UMi.b':'Kochab|131|K4 III|','Cas.a':'Schedar|228|K0 III|','Cas.b':'Caph|55|F2 III|','Cas.g':'Navi|550|B0 IV|Variable imprévisible, entourée des nébuleuses IC 59 et IC 63.',
'Cep.a':'Alderamin|49|A8 V|','Cep.d':'Delta Céphée|890|F5 Ib|Prototype des céphéides, période de 5,37 jours.','Cep.mu':'Étoile grenat|2800|M2 Ia|Supergéante rouge, l’une des plus grandes connues.','Dra.a':'Thuban|303|A0 III|Étoile polaire il y a environ 4 800 ans.','Dra.g':'Eltanin|154|K5 III|',
'And.a':'Alphératz|97|B8 IV|','And.b':'Mirach|197|M0 III|Point de départ pour trouver M31.','And.g':'Almach|350|K3 II|Belle double or et bleu.','Peg.a':'Markab|133|B9 V|','Peg.b':'Scheat|196|M2 II|','Peg.g':'Algénib|390|B2 IV|','Peg.e':'Enif|690|K2 Ib|',
'Per.a':'Mirfak|510|F5 Ib|','Per.b':'Algol|90|B8 V|Binaire à éclipses : baisse d’éclat tous les 2,87 jours.','Ari.a':'Hamal|66|K2 III|','Tau.a':'Aldébaran|65|K5 III|Devant les Hyades, sans en faire partie.','Tau.b':'Elnath|134|B7 III|','Tau.h':'Alcyone|440|B7 III|La plus brillante des Pléiades.',
'Aur.a':'Capella|43|G8 III|Système de quatre étoiles.','Aur.b':'Menkalinan|81|A1 IV|','Gem.a':'Castor|51|A1 V|Système sextuple.','Gem.b':'Pollux|34|K0 III|Géante avec une exoplanète connue.','Gem.g':'Alhéna|109|A0 IV|',
'Ori.a':'Bételgeuse|550|M1 Ia|Supergéante rouge variable, future supernova. Distance incertaine.','Ori.b':'Rigel|860|B8 Ia|','Ori.g':'Bellatrix|250|B2 III|','Ori.d':'Mintaka|1200|O9 II|','Ori.e':'Alnilam|2000|B0 Ia|Distance incertaine.','Ori.z':'Alnitak|1260|O9 Ib|Tout près de la Flamme et de la Tête de Cheval.','Ori.k':'Saïph|650|B0 Ia|',
'CMa.a':'Sirius|8.6|A1 V|L’étoile la plus brillante du ciel nocturne.','CMa.e':'Adhara|430|B2 II|','CMa.b':'Mirzam|490|B1 II|','CMi.a':'Procyon|11.5|F5 IV|','Leo.a':'Régulus|79|B8 IV|','Leo.b':'Denebola|36|A3 V|','Leo.g':'Algieba|130|K1 III|Double serrée dorée.','Hya.a':'Alphard|177|K3 II|',
'Vir.a':'Spica|250|B1 V|','Vir.e':'Vindemiatrix|110|G8 III|','CVn.a':'Cor Caroli|115|A0 V|','Boo.a':'Arcturus|37|K1 III|','Boo.e':'Izar|203|K0 II|','CrB.a':'Alphecca|75|A0 V|','Her.a':'Rasalgethi|360|M5 II|','Lyr.a':'Véga|25|A0 V|Référence historique des magnitudes.','Lyr.b':'Sheliak|960|B7 II|',
'Cyg.a':'Deneb|2600|A2 Ia|Près de la nébuleuse North America. Distance incertaine.','Cyg.b':'Albiréo|430|K3 II|Double or et bleu, superbe à faible grossissement.','Cyg.g':'Sadr|1800|F8 Ib|Au milieu d’un vaste champ de nébuleuses.','Aql.a':'Altaïr|16.7|A7 V|','Aql.g':'Tarazed|395|K3 II|','Oph.a':'Rasalhague|49|A5 III|','Ser.a':'Unukalhai|74|K2 III|',
'Lib.b':'Zubeneschamali|185|B8 V|','Lib.a':'Zubenelgenubi|76|A3 IV|','Sco.a':'Antarès|550|M1 Ib|Supergéante rouge entourée d’un nuage coloré très photogénique.','Sco.la':'Shaula|570|B2 IV|','Sgr.e':'Kaus Australis|143|B9 III|','Sgr.sg':'Nunki|228|B2 V|','Cap.d':'Deneb Algedi|39|A7 III|','Aqr.a':'Sadalmelik|520|G2 Ib|','Aqr.b':'Sadalsuud|540|G0 Ib|','Aqr.g':'Sadachbia|160|A0 V|',
'PsA.a':'Fomalhaut|25|A3 V|','Cet.b':'Diphda|96|K0 III|','Cet.o':'Mira|300|M7 III|Variable de magnitude 3 à 9 environ en 332 jours.','Eri.a':'Achernar|139|B6 V|','Car.a':'Canopus|310|A9 II|','Cen.a':'Alpha Centauri|4.4|G2 V|Le système stellaire le plus proche.','Cen.b':'Hadar|390|B1 III|','Cru.a':'Acrux|320|B0 IV|','Cru.b':'Mimosa|280|B0 III|'};
const GREEK={a:'α',b:'β',g:'γ',d:'δ',e:'ε',z:'ζ',h:'η',th:'θ',i:'ι',k:'κ',la:'λ',mu:'μ',nu:'ν',xi:'ξ',o:'ο',pi:'π',rh:'ρ',sg:'σ',ta:'τ',up:'υ',ph:'φ',ch:'χ',ps:'ψ',om:'ω',p1:'π¹',p2:'π²',p3:'π³',p4:'π⁴',p5:'π⁵'};
// Ciel profond : id|nom|type|const|RA hhmm.m|Déc ±ddmm|mag|taille (')|distance (al)
const DSO_RAW=`M1|Nébuleuse du Crabe|SNR|Tau|0534.532|+2200.84|8.4|7|6500
M2||GC|Aqr|2133.45|-0049.4|6.3|16|37500
M3||GC|CVn|1342.183|+2822.53|6.2|18|33900
M4||GC|Sco|1623.583|-2631.53|5.6|26|6000
M5||GC|Ser|1518.567|+0204.97|5.6|23|24500
M6|Amas du Papillon|OC|Sco|1740.35|-3215.25|4.2|25|1600
M7|Amas de Ptolémée|OC|Sco|1753.85|-3447.57|3.3|80|980
M8|Nébuleuse de la Lagune|EN|Sgr|1803.68|-2422.8|6|90|4100
M9||GC|Oph|1719.2|-1830.97|7.7|12|25800
M10||GC|Oph|1657.15|-0405.97|6.6|20|14300
M11|Amas du Canard sauvage|OC|Sct|1851.1|-0616.2|6.3|14|6200
M12||GC|Oph|1647.25|-0156.87|6.7|16|15700
M13|Amas d’Hercule|GC|Her|1641.7|+3627.68|5.8|20|22200
M14||GC|Oph|1737.6|-0314.75|7.6|11|30300
M15||GC|Peg|2129.967|+1210.02|6.2|18|33600
M16|Nébuleuse de l’Aigle|EN|Ser|1818.8|-1348.42|6|35|7000
M17|Nébuleuse Oméga|EN|Sgr|1820.784|-1610.32|6|25|5000
M18||OC|Sgr|1819.967|-1706.12|7.5|9|4900
M19||GC|Oph|1702.633|-2616.08|6.8|17|28700
M20|Nébuleuse Trifide|EN|Sgr|1802.7|-2258.32|6.3|28|4100
M21||OC|Sgr|1804.217|-2229.4|6.5|13|4250
M22||GC|Sgr|1836.4|-2354.2|5.1|32|10600
M23||OC|Sgr|1757.083|-1859.12|6.9|27|2150
M24|Nuage stellaire du Sagittaire|OC|Sgr|1816.9|-1829|4.6|90|10000
M25||OC|Sgr|1831.783|-1906.9|4.6|32|2000
M26||OC|Sct|1845.317|-0923.02|8|15|5000
M27|Nébuleuse de l’Haltère|PN|Vul|1959.6|+2243.26|7.4|8|1360
M28||GC|Sgr|1824.55|-2452.18|6.8|11|18000
M29||OC|Cyg|2023.967|+3830.47|7.1|7|4000
M30||GC|Cap|2140.367|-2310.75|7.2|12|27000
M31|Galaxie d’Andromède|G|And|0042.733|+4116.15|3.4|178|2500000
M32||G|And|0042.7|+4051.92|8.1|7.7|2490000
M33|Galaxie du Triangle|G|Tri|0133.85|+3039.62|5.7|62|2730000
M34||OC|Per|0242.117|+4244.77|5.5|35|1500
M35||OC|Gem|0609.083|+2420.32|5.3|28|2800
M36||OC|Aur|0536.3|+3408.45|6.3|12|4100
M37||OC|Aur|0552.3|+3233.18|6.2|24|4500
M38||OC|Aur|0528.7|+3551.3|7.4|21|4200
M39||OC|Cyg|2131.8|+4826.28|4.6|32|825
M40|Winnecke 4|OC|UMa|1222.4|+5805|8.4|1|510
M41||OC|CMa|0646|-2045.25|4.5|38|2300
M42|Grande nébuleuse d’Orion|EN|Ori|0535.276|-0523.4|4|85|1344
M43|Nébuleuse de Mairan|EN|Ori|0535.517|-0516.05|9|20|1300
M44|Amas de la Crèche|OC|Cnc|0840.1|+1959|3.7|95|577
M45|Les Pléiades|OC|Tau|0347|+2407|1.6|110|440
M46||OC|Pup|0741.783|-1448.6|6.1|27|5400
M47||OC|Pup|0736.583|-1428.95|4.4|30|1600
M48||OC|Hya|0813.717|-0545.03|5.5|54|1500
M49||G|Vir|1229.783|+0800.03|8.4|10.2|56000000
M50||OC|Mon|0702.667|-0821.85|5.9|16|3200
M51|Galaxie du Tourbillon|G|CVn|1329.883|+4711.72|8.4|13.7|28000000
M52||OC|Cas|2324.8|+6135.58|7.3|13|5000
M53||GC|Com|1312.917|+1810.15|7.6|13|58000
M54||GC|Sgr|1855.05|-3028.72|7.6|12|87000
M55||GC|Sgr|1940|-3057.72|6.3|19|17600
M56||GC|Lyr|1916.6|+3011.07|8.3|9|32900
M57|Nébuleuse de la Lyre|PN|Lyr|1853.584|+3301.74|8.8|1.5|2570
M58||G|Vir|1237.733|+1149.08|9.7|5|62000000
M59||G|Vir|1242.033|+1138.82|9.6|4.6|60000000
M60||G|Vir|1243.667|+1133.17|8.8|6.8|55000000
M61||G|Vir|1221.917|+0428.42|9.7|6.9|52000000
M62||GC|Oph|1701.217|-3006.73|6.5|15|22200
M63|Galaxie du Tournesol|G|CVn|1315.817|+4201.75|8.6|11.8|29000000
M64|Galaxie de l’Œil noir|G|Com|1256.733|+2140.98|8.5|10.5|17000000
M65|Triplet du Lion|G|Leo|1118.933|+1305.55|9.3|7.6|35000000
M66|Triplet du Lion|G|Leo|1120.25|+1259.5|8.9|10.3|36000000
M67||OC|Cnc|0851.333|+1148.72|6.1|30|2700
M68||GC|Hya|1239.467|-2644.58|7.8|11|33600
M69||GC|Sgr|1831.383|-3220.88|7.6|10|29700
M70||GC|Sgr|1843.217|-3217.52|7.9|8|29300
M71||GC|Sge|1953.767|+1846.7|8.2|7|13000
M72||GC|Aqr|2053.467|-1232.22|9.3|7|55000
M73||OC|Aqr|2058.933|-1238.13|9|3|2500
M74|Galaxie du Fantôme|G|Psc|0136.7|+1547.02|9.4|9.9|32000000
M75||GC|Sgr|2006.083|-2155.33|8.5|7|67500
M76|Petite Haltère|PN|Per|0142.328|+5134.53|10.1|2.7|2500
M77||G|Cet|0242.683|-0000.8|8.9|6.1|47000000
M78||RN|Ori|0546.76|+0004.74|8.3|8|1350
M79||GC|Lep|0524.183|-2431.45|7.7|10|42000
M80||GC|Sco|1617.05|-2258.5|7.3|10|32600
M81|Galaxie de Bode|G|UMa|0955.55|+6903.92|6.9|21.6|11800000
M82|Galaxie du Cigare|G|UMa|0955.883|+6940.77|8.4|11|11500000
M83|Moulinet austral|G|Hya|1337.017|-2951.93|7.6|13.6|15000000
M84||G|Vir|1225.067|+1253.22|9.1|7.4|60000000
M85||G|Com|1225.4|+1811.48|9.1|7|60000000
M86|Chaîne de Markarian|G|Vir|1226.2|+1256.77|8.9|11.5|52000000
M87|Virgo A|G|Vir|1230.817|+1223.47|8.6|7.1|53500000
M88||G|Com|1232|+1425.22|9.6|8.7|47000000
M89||G|Vir|1235.667|+1233.38|9.8|8.1|50000000
M90||G|Vir|1236.833|+1309.78|9.5|9.1|58700000
M91||G|Com|1235.433|+1429.78|10.2|5.6|63000000
M92||GC|Her|1717.117|+4308.2|6.4|14|26700
M93||OC|Pup|0744.483|-2351.18|6|22|3600
M94||G|CVn|1250.883|+4107.23|8.2|7.7|16000000
M95||G|Leo|1043.967|+1142.23|9.7|7.2|32600000
M96||G|Leo|1046.767|+1149.2|9.2|8.3|31000000
M97|Nébuleuse du Hibou|PN|UMa|1114.8|+5501.14|9.9|3.4|2030
M98||G|Com|1213.8|+1454.02|10.1|11|44000000
M99||G|Com|1218.833|+1425|9.9|5|50000000
M100||G|Com|1222.917|+1549.3|9.3|6.1|55000000
M101|Galaxie du Moulinet|G|UMa|1403.217|+5420.93|7.9|24|21000000
M102|Galaxie du Fuseau|G|Dra|1506.5|+5545.8|9.9|6.3|50000000
M103||OC|Cas|0133.367|+6039.48|7.4|6|10000
M104|Galaxie du Sombrero|G|Vir|1240|-1137.38|8|8.5|31000000
M105||G|Leo|1047.833|+1234.9|9.3|4.9|36600000
M106||G|CVn|1218.95|+4718.23|8.4|17|24000000
M107||GC|Oph|1632.533|-1303.22|7.9|13|20900
M108||G|UMa|1111.517|+5540.45|10|8.7|46000000
M109||G|UMa|1157.6|+5322.47|9.8|8.1|83000000
M110||G|And|0040.367|+4141.12|8.1|16.2|2690000
NGC 7000|Nébuleuse North America|EN|Cyg|2059.28|+4431.8|4|120|2600
IC 5070|Nébuleuse du Pélican|EN|Cyg|2051|+4424|8|60|2600
NGC 6960|Dentelles du Cygne, ouest|SNR|Cyg|2045.7|+3043.02|7|70|2400
NGC 6992|Dentelles du Cygne, est|SNR|Cyg|2056.32|+3136|7|78|2400
IC 1318|Nébuleuse du Papillon (Sadr)|EN|Cyg|2022.24|+4015.42|7|180|3700
NGC 6888|Nébuleuse du Croissant|EN|Cyg|2012.12|+3821.3|7.4|20|5000
Sh2-101|Nébuleuse de la Tulipe|EN|Cyg|1959.92|+3516.8|9|20|6000
IC 1396|Trompe d’Éléphant|EN|Cep|2139.08|+5730|3.5|170|2400
NGC 7023|Nébuleuse de l’Iris|RN|Cep|2101.6|+6810.2|6.8|18|1300
NGC 7380|Nébuleuse du Sorcier|EN|Cep|2247.36|+5807.8|7.2|25|7200
NGC 6946|Galaxie du Feu d’artifice|G|Cep|2034.867|+6009.23|8.8|11.4|25000000
NGC 7635|Nébuleuse de la Bulle|EN|Cas|2320.76|+6112.6|10|15|7100
NGC 281|Nébuleuse Pacman|EN|Cas|0053|+5637.2|7.4|35|9500
IC 1805|Nébuleuse du Cœur|EN|Cas|0232.7|+6127.42|6.5|150|7500
IC 1848|Nébuleuse de l’Âme|EN|Cas|0252.8|+6024|6.5|120|7500
IC 63|Fantôme de Cassiopée|EN|Cas|0059.48|+6054.6|10|10|550
NGC 457|Amas de la Chouette|OC|Cas|0119.55|+5817.45|6.4|13|7900
NGC 7789|Rose de Caroline|OC|Cas|2357.4|+5642.5|6.7|16|7600
NGC 869|Double Amas de Persée|OC|Per|0220|+5708|3.7|60|7500
NGC 1499|Nébuleuse de la Californie|EN|Per|0403.24|+3622.2|6|160|1000
NGC 1333||RN|Per|0329.08|+3122.2|5.6|12|1000
NGC 891||G|And|0222.55|+4220.95|9.9|13|30000000
IC 405|Étoile flamboyante|EN|Aur|0516.48|+3421.6|6|37|1500
IC 410|Nébuleuse des Têtards|EN|Aur|0522.7|+3322.2|7.5|40|12000
Sh2-240|Simeis 147|SNR|Tau|0541|+2800|12|180|3000
Mel 25|Les Hyades|OC|Tau|0427|+1552|.5|330|153
NGC 1977|Homme qui court|RN|Ori|0535.3|-0449|7|40|1500
NGC 2024|Nébuleuse de la Flamme|EN|Ori|0541.72|-0151.36|7|30|1350
IC 434|Nébuleuse de la Tête de Cheval|DN|Ori|0541.016|-0227.24|7.3|60|1375
Sh2-276|Boucle de Barnard|EN|Ori|0538|-0230|5|600|1400
NGC 2174|Tête de Singe|EN|Ori|0609.6|+2030|6.8|40|6400
IC 443|Nébuleuse de la Méduse|SNR|Gem|0617.2|+2233|9|50|5000
NGC 2392|Nébuleuse de l’Esquimau|PN|Gem|0729.18|+2054.72|9.2|0.8|6500
NGC 2237|Nébuleuse de la Rosette|EN|Mon|0632|+0458.2|5|80|5200
NGC 2264|Cône et Sapin de Noël|EN|Mon|0640.968|+0945|3.9|60|2600
IC 2177|Nébuleuse de la Mouette|EN|Mon|0705.6|-1054|7|120|3700
NGC 2359|Casque de Thor|EN|CMa|0718.52|-1313.62|11|16|12000
NGC 2403||G|Cam|0736.85|+6536.15|8.5|20|9700000
IC 342|Galaxie cachée|G|Cam|0346.8|+6805.78|8.4|19.8|10700000
NGC 2903||G|Leo|0932.167|+2130.05|9|11.9|30000000
NGC 3628|Galaxie du Hamburger|G|Leo|1120.283|+1335.38|9.5|14.8|35000000
NGC 4565|Galaxie de l’Aiguille|G|Com|1236.35|+2559.27|9.6|16.8|43000000
NGC 4631|Galaxie de la Baleine|G|CVn|1242.133|+3232.48|9.2|14.5|30000000
NGC 5907||G|Dra|1515.9|+5619.73|10.3|11.3|50000000
NGC 6543|Nébuleuse de l’Œil de chat|PN|Dra|1758.556|+6637.98|8.1|0.4|3300
NGC 7331||G|Peg|2237.067|+3424.93|9.5|9.3|40000000
NGC 7293|Nébuleuse de l’Hélice|PN|Aqr|2229.64|-2050.22|7.6|25|650
NGC 7009|Nébuleuse Saturne|PN|Aqr|2104.18|-1121.78|8|0.7|5200
NGC 253|Galaxie du Sculpteur|G|Scl|0047.55|-2517.3|7.2|26.8|11400000
NGC 246|Nébuleuse du Crâne|PN|Cet|0047.052|-1152.32|10.9|4|1600
IC 4592|Tête de cheval bleue|RN|Sco|1611.983|-1927.28|4|150|400
IC 4604|Rho Ophiuchi|RN|Oph|1625.52|-2326.4|5|60|460
Cr 399|Le Cintre|OC|Vul|1926.2|+2006|3.6|60|420`;
const DTYPE={G:'Galaxie',OC:'Amas ouvert',GC:'Amas globulaire',EN:'Nébuleuse en émission',RN:'Nébuleuse par réflexion',PN:'Nébuleuse planétaire',SNR:'Reste de supernova',DN:'Nébuleuse obscure'};
// Comètes (JPL SBDB, 21 déc. 2026) : nom|q|e|i|nœud|arg. périhélie|T (JD)|H|K. * = retour calculé à partir du passage précédent
const COMETS_RAW=`2P/Encke*|.33918|.84709|11.343|334.014|187.280|2461446.75|11.5|15
45P/Honda-Mrkos-Pajdušáková*|.56|.8167|4.248|88.935|326.344|2461649|13.5|20
104P/Kowal 2*|1.0731|.66545|5.701|207.214|227.246|2461691.5|10.5|10
161P/Hartley-IRAS|1.27733|.834668|95.643|1.312|46.909|2461373.31|10.5|10
220P/McNaught|1.556|.501|8.13|150.11|180.62|2461205.3|6|35
450P/LONEOS|5.467|.3112|10.56|124.9|21.73|2461427.28|6.8|11.25
512P/PANSTARRS|4.827|.1563|12.55|73.77|307.55|2461372.15|7.4|14.75
P/2009 Y2 (Kowalski)|2.385|.6358|29.93|262.02|172.24|2461382.7|12.9|12.25
P/2018 VN2 (Leonard)|2.118|.4784|18.26|226.44|138.92|2461267.97|9.7|22
C/2024 D1 (Lemmon)|6.695|.9989|132.45|179.67|125.76|2461742.88|7.8|8.5
C/2024 J3 (ATLAS)|3.866|1.0002|75.64|285.96|74.09|2461369.91|9.5|4.5
C/2024 R4 (PANSTARRS)|4.409|1.0024|95.38|345.94|109.01|2461705.25|6.1|7.75
C/2024 T5 (ATLAS)|3.84|1.0022|52.39|100.68|352.47|2461531.76|6.2|7.5
C/2025 A1 (Lemmon)|5.344|1.0025|33.42|101.33|68.08|2461477.35|6.6|10.5
C/2025 B2 (Borisov)|8.239|1.0021|91.75|84.87|78.87|2461295.39|6.5|8.25
C/2025 E1 (PANSTARRS)|3.998|.9975|69.06|344.59|274.42|2461307.21|7|12.75
C/2025 J1 (Borisov)|3.58|.9974|95.44|273.98|166.62|2461203.29|9.5|9
C/2025 M2 (PANSTARRS)|2.721|1.0019|173.22|305.53|96.75|2461733.01|5.6|11
C/2025 R3 (PANSTARRS)|.499|1.0004|124.73|38.69|162.23|2461150.39|11.7|11.25
C/2025 V2 (Rankin)|1.952|1.0006|37.29|138.08|102.73|2461487.48|11.6|5.75
C/2025 X1 (PANSTARRS)|4.669|.8619|36.96|95.64|85.64|2461385.5|7.1|13.75
C/2025 Y1 (ATLAS)|2.602|.9996|14.56|166.55|124.3|2461692.55|6.5|9.25
C/2026 A2 (Bok)|1.938|.9977|82.31|206.59|155.94|2461396.85|9.4|11.5
C/2026 A3 (PANSTARRS)|4.812|1.0055|157.43|307.01|238.86|2461677.31|6.9|12
C/2026 AZ17 (Bok)|2.473|.9619|36.23|149.97|146.91|2461367.72|9.4|15.25
C/2026 B3 (PANSTARRS)|5.816|.9949|100.83|346.25|205.21|2461530.62|6.7|10.75
C/2026 H1 (PANSTARRS)|6.084|1.0006|115.59|178.73|349.64|2461204.88|8.8|10
C/2026 H3 (Bok)|7.728|1.0037|142.57|352.49|98.49|2461183.55|7.2|11.5
C/2026 J1 (PANSTARRS)|2.524|.901|73.12|100.36|129.52|2461221.86|7.3|25
C/2026 L1 (PANSTARRS)|4.879|.9938|67.26|130.5|200.61|2461506.99|6.9|12.25
C/2026 M3 (MASTER)|12.053|1.0012|93.9|282.37|51.13|2461451.61|9.4|4.75
C/2026 M5 (PANSTARRS)|4.984|.9361|147.46|114.5|144.27|2461322.21|7.5|14.5
C/2026 N1 (PANSTARRS)|5.212|.9995|86.08|265.69|74.31|2461801.25|7|11.5
C/2026 O1 (PANSTARRS)|1.499|1.0008|137.25|177.92|304.43|2461604.91|6.2|16
P/2026 P1 (PANSTARRS)|3.614|.5365|8.47|19.46|337.77|2461371.42|11.7|10
C/2026 P2 (PANSTARRS)|2.48|.9998|63.02|23.44|78.88|2461731.2|6.5|12.5
C/2026 Q1 (ATLAS)|2.123|.9442|65.77|273.04|302.47|2461238.53|12.5|13.5
C/2026 S1 (Euclid)|8.739|.9976|85.22|304.14|102.32|2461660.12|6.2|10
C/2026 S2 (ATLAS)|4.374|.9965|158.46|351.97|304.14|2461558.88|8.7|10
P/2026 T1 (ATLAS)|3.514|.3243|16.8|226.18|70.4|2461263.89|7|10
P/2026 V1 (Lemmon)|3.862|.4476|13.3|105.99|347.24|2461491.91|7.1|15.75
C/2026 V3 (Lemmon)|2.714|.936|36.53|94.4|108.83|2461800.67|7.1|13.75
C/2026 V4 (GOTO)|5.115|1.0004|125.66|22.05|294.45|2461617.56|6.7|11.25
C/2026 X3 (PANSTARRS)|2.073|1.0075|126.26|156.69|62.43|2461581.23|12.2|10`;
// Événements : date UTC|type|titre|détail
const EVENTS_RAW=`2026-12-22T22:00|M|Ursides|Environ 10 météores/h au maximum
2027-01-03T12:00|P|Vénus au plus loin du Soleil|47° à l’ouest, ciel du matin
2027-01-04T03:25|M|Quadrantides|Pic très bref, souvent l’une des meilleures pluies
2027-01-22T23:30|C|Encke près de Sadachbia|Environ 1° de l’étoile γ Verseau, au crépuscule
2027-02-03T12:00|P|Mercure visible le soir|18,3° à l’est du Soleil
2027-02-03T18:00|C|Encke au plus près de la Terre|Magnitude prévue 5 à 6, mais très près du Soleil
2027-02-06T16:00|E|Éclipse annulaire de Soleil|Non visible du Québec
2027-02-10T05:00|C|Périhélie de 2P/Encke|Trop près du Soleil pour l’observer
2027-02-11T00:00|P|Opposition de Jupiter|Meilleure période de l’année pour la photographier
2027-02-19T16:00|P|Opposition de Mars|Au plus près de la Terre le 20 février
2027-02-20T23:13|E|Éclipse pénombrale de Lune|Au lever de la Lune au Québec, assombrissement léger
2027-03-17T12:00|P|Mercure visible le matin|27,6° à l’ouest du Soleil
2027-03-31T12:00|P|Mars près de Jupiter|Séparation d’environ 4,3°
2027-04-23T01:40|M|Lyrides|Environ 18 météores/h
2027-04-24T12:00|P|Vénus frôle Neptune|0,2° de séparation
2027-05-06T09:00|M|Êta aquarides|Poussières de la comète de Halley, basses au Québec
2027-05-07T12:00|P|Vénus près de Saturne|0,6° de séparation, le matin
2027-05-15T12:00|P|Mars près de Régulus|1,2° de séparation
2027-05-28T12:00|P|Mercure visible le soir|22,9° à l’est du Soleil
2027-06-22T12:00|C|C/2025 Y1 (ATLAS) au plus près|1,95 UA, magnitude 11 à 12
2027-07-15T12:00|P|Mercure visible le matin|20,7° à l’ouest du Soleil
2027-07-18T16:03|E|Éclipse pénombrale de Lune|Quasi imperceptible, non visible du Québec
2027-07-22T12:00|C|45P au plus près de la Terre|0,53 UA
2027-07-27T12:00|P|Jupiter près de Régulus|0,4° de séparation, bas au crépuscule
2027-07-31T06:00|M|Delta aquarides du Sud|Avec les Alpha capricornides
2027-08-02T10:07|E|Éclipse totale de Soleil|Espagne, Afrique du Nord, Arabie. Non visible du Québec
2027-08-13T09:00|M|Perséides|Jusqu’à 100 météores/h sous un ciel noir
2027-08-17T07:14|E|Éclipse pénombrale de Lune|Visible au Québec en fin de nuit
2027-08-24T12:00|P|Mars près de Spica|1,9° de séparation
2027-08-31T12:00|C|Périhélie de 45P|Magnitude 5 à 8,5 selon les prévisions, ciel du matin
2027-09-01T15:30|M|Aurigides|Faible activité, sursauts possibles
2027-09-24T12:00|P|Mercure visible le soir|26,3° à l’est du Soleil
2027-09-28T12:00|P|Opposition de Neptune|Magnitude 7,8
2027-10-08T12:00|M|Draconides|À regarder dès le début de la soirée
2027-10-13T06:00|C|Périhélie de 104P et C/2025 Y1|Magnitudes prévues vers 10,5 et 11,5
2027-10-18T12:00|P|Opposition de Saturne|Meilleure période pour ses anneaux
2027-10-22T04:00|M|Orionides|Environ 20 météores/h
2027-10-30T12:00|P|Mars près d’Antarès|3,7° de séparation, très bas
2027-11-04T12:00|P|Mercure visible le matin|18,8° à l’ouest du Soleil
2027-11-06T06:00|M|Taurides du Sud|Peu nombreuses, bolides fréquents
2027-11-18T06:00|M|Léonides|Environ 15 météores/h
2027-11-25T12:00|P|Vénus près de Mars|0,3° de séparation, dans le Sagittaire
2027-11-30T12:00|P|Opposition d’Uranus|Magnitude 5,6
2027-12-14T12:00|M|Géminides|Jusqu’à 120 météores/h, la plus riche de l’année
2027-12-22T22:00|M|Ursides|Environ 10 météores/h`;
// Villes (population en milliers) pour l'estimation de pollution lumineuse
const CITIES_RAW=`Ottawa,45.42,-75.69,1000;Gatineau,45.48,-75.65,290;Montréal,45.52,-73.62,2100;Laval,45.6,-73.73,440;Longueuil,45.52,-73.46,420;Québec,46.81,-71.25,750;Lévis,46.75,-71.2,150;Sherbrooke,45.4,-71.9,175;Trois-Rivières,46.35,-72.56,140;Saguenay,48.42,-71.06,145;Drummondville,45.88,-72.48,81;Saint-Jérôme,45.78,-74,82;Granby,45.4,-72.73,70;Saint-Hyacinthe,45.63,-72.96,58;Joliette,46.02,-73.44,50;Victoriaville,46.05,-71.97,48;Shawinigan,46.56,-72.74,50;Rimouski,48.45,-68.52,49;Rouyn-Noranda,48.24,-79.02,42;Val-d’Or,48.1,-77.78,33;Alma,48.55,-71.65,31;Sept-Îles,50.21,-66.38,25;Baie-Comeau,49.22,-68.15,20;Mont-Laurier,46.55,-75.5,14;Maniwaki,46.38,-75.97,4;Buckingham,45.59,-75.42,16;Thurso,45.6,-75.24,3;Lachute,45.66,-74.34,13;Mont-Tremblant,46.12,-74.6,11;Sainte-Agathe,46.05,-74.28,11;Rivière-du-Loup,47.83,-69.54,20;La Tuque,47.44,-72.78,11;Amos,48.57,-78.12,13;Gaspé,48.83,-64.48,15;Thetford Mines,46.1,-71.3,26;Saint-Georges,46.12,-70.67,33;Salaberry,45.26,-74.13,42;Cornwall,45.02,-74.73,47;Kingston,44.23,-76.49,130;Brockville,44.59,-75.68,22;Smiths Falls,44.9,-76.02,9;Carleton Place,45.14,-76.14,13;Arnprior,45.43,-76.35,10;Renfrew,45.47,-76.68,8;Pembroke,45.82,-77.11,16;Petawawa,45.9,-77.28,18;Hawkesbury,45.61,-74.6,10;Rockland,45.55,-75.29,13;Casselman,45.31,-75.09,4;Perth,44.9,-76.25,6;Shawville,45.6,-76.49,2;Bancroft,45.06,-77.86,3;Peterborough,44.3,-78.32,85;Belleville,44.16,-77.38,55;Oshawa,43.9,-78.86,400;Toronto,43.7,-79.4,5600;Hamilton,43.25,-79.87,750;Barrie,44.39,-79.69,150;North Bay,46.31,-79.46,52;Sudbury,46.49,-80.99,165;Timmins,48.47,-81.33,41;Plattsburgh,44.7,-73.45,30;Burlington,44.48,-73.21,120;Watertown,43.97,-75.91,40;Ogdensburg,44.69,-75.49,10;Syracuse,43.05,-76.15,400;Rochester,43.16,-77.61,700;Fredericton,45.96,-66.64,65;Moncton,46.09,-64.77,110;Edmundston,47.37,-68.33,17`;
if(typeof module!=='undefined')module.exports={CONST_RAW,STAR_INFO,GREEK,DSO_RAW,DTYPE,COMETS_RAW,EVENTS_RAW,CITIES_RAW};
