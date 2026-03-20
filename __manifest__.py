{
    'name': 'GitHub Repo Snippet',
    'category': 'Website/Widgets',
    'version': '1.0',
    'author': "Felipe Pino",
    'summary': 'Snippet para mostrar repositorios de GitHub en el sitio web Odoo',
    'depends': ['website'],
    'data': [
        'views/assets.xml',
        'views/snippets.xml',
    ],
    'installable': True,
    'application': False,
    'license': 'LGPL-3',
}