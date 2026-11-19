import os

import pymysql
from flask import Flask, make_response, render_template
from werkzeug.middleware.proxy_fix import ProxyFix

app = Flask(__name__)

app.wsgi_app = ProxyFix(
    app.wsgi_app,
    x_for=1,
    x_proto=1,
    x_prefix=1,
)


def hae_laskuri():
    kayttaja = os.environ.get("DB_RO_USER", "viikko4ro")
    salasana = os.environ.get("DB_RO_PASSWORD", "testi123")
    yhteys = pymysql.connect(
        unix_socket="/run/mysqld/mysqld.sock",
        user=kayttaja,
        password=salasana,
        database="viikko2",
        charset="utf8mb4",
        autocommit=False,
    )
    try:
        with yhteys.cursor() as kursori:
            kursori.execute("SELECT kaynnit FROM laskuri WHERE id = 1")
            rivi = kursori.fetchone()
            return rivi[0] if rivi else 0
    finally:
        yhteys.close()


@app.route("/")
def etusivu():
    kaynnit = hae_laskuri()
    vastaus = make_response(render_template("index.html", kaynnit=kaynnit))
    vastaus.headers["Cache-Control"] = "no-store"
    return vastaus
