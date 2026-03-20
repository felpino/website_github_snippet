{
    'name': 'GitHub Embedded Repo Snippet',
    'category': 'Website/Widgets',
    'version': '1.0.1',
    'author': 'Felipe Pino',
    'website': 'https://github.com/fpinopin',
    'summary': 'Snippet que embebe la vista oficial de GitHub (dark mode) en tu sitio web Odoo.',
    'description': """
GitHub Embedded Repo Snippet
==========================
Este módulo añade un nuevo bloque (snippet) al editor de sitios web de Odoo que permite mostrar repositorios de GitHub con su diseño oficial:
- Vista de archivos y carpetas del repositorio.
- Cabecera con usuario/repo y badge de Public/Private.
- Estadísticas en tiempo real (estrellas, forks, seguidores).
- Mensaje del último commit.
- Configurable directamente desde la barra lateral con un diálogo amigable.
    """,
    'depends': ['website'],
    'data': [
        'views/assets.xml',
        'views/snippets.xml',
    ],
    'images': ['static/description/banner.png'],
    'installable': True,
    'application': False,
    'auto_install': False,
    'license': 'LGPL-3',
}