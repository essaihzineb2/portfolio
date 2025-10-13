import user_image from './user-image.jpg';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.jpeg';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.jpg';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};

export const workData = [
    {
        title: "Développement d’une application web de gestion des sinistres",
        description: `Ce projet consiste à développer une application web complète
    qui permet de gérer les sinistres pour l'entreprise de location Europcar Bretagne. 
    L'application inclut la création des fiches d'état départ et retour ,après la prise des photos et la signature du client, 
    et l'envoi automatique de cette fiche généré aux clients. j'ai travaillé en autonomie sur ce projet en utilisant.
    VB.net ,ASP.net,Telerik et Bootstrap,et j'ai réussi à bien comprendre les besoins de cahier de charge 
    et de rendre le processus plus rapide et plus transparent.`,
        bgImage: '/work-1.png',
    },
    
    {
        title: 'Développement d’une interface de prévision du parc automobile',
        description: `Pendant mon stage de M1 au sein de Clicsystemes Brest ,j'ai travaillé sur un outil
        de calcul des prévisions de parc automobile qui existe déjà et qui permet d'avoir les informations
        du parc jusqu'à j+6 ,le défi était d'étendre cette fonctionnalité jusqu'à J+X avec X paramétrable
        j'ai commencé par la compréhension du besoin en échangeant avec mon responsable et le personnel concerné
        par l'outil et après validation de la conception,j'ai développé l'outil avec du VB.net et ASP.net,j'ai aussi 
        exploité plusieurs bibliotèques notamment pour la génération des pdfs.`,
        bgImage: '/work-2.png',
    },
    {
        title: 'Application Web de Validation de Compétences via Jeux Sérieux',
        description: `Web Développement d'une plateforme éducative complète permettant aux utilisateurs
        de s'inscrire et de participer à des jeux éducatifs. Le système inclut des
        fonctionnalités avancées de création, gestion et suivi de scénarios pédagogique
        pour faciliter l'apprentissage par le jeu,j'ai travaillé en groupe sur l'application
        en utilisant du php,MYSQL,Bootstrap,et HTML5/CSS.`,
        bgImage: '/work-3.png',
    },
    {
        title: 'Langage de Script pour Animations Graphiques',
        description:`Pendant un projet académique ,j'ai travaillé en autonomie
        sur le développement d'un interpréteur personnalisé permettant d'animer et
         de contrôler des formes géométriques via des scripts. Le projet comprend une interface
         graphique utilisateur intuitive développée avec JavaFX, facilitant la création et la manipulation
         d'animations complexes. Tests unitaires réalisés avec JUnit pour garantir la fiabilité du code.`,
        bgImage: '/work-4.png',
    },
]



export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML, CSS, JavaScript, React Js, Next Js, Node Js, Symfony, Spring boot, SQL, NoSQL,Vb.net' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'Master en Ingénieurie logicielle et développement Web ' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projets', description: 'J’ai travaillé sur divers projets dans différents domaines avec des entreprises en France dans le cadre des stages et alternance.' }
];

export const toolsData = [
    assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git
];