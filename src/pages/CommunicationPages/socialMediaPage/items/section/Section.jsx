import React from 'react';
import './section.scss';

export default function Section() {
    return (
        <section className="social-media-page__section">
            <a
                className="social-media-page__section__website"
                href="https://anthropology.uz"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="fa-solid fa-globe" />
                <span>anthropology.uz</span>
            </a>

            <a
                className="social-media-page__section__telegram"
                href="https://t.me/Antro_uz"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="fa-brands fa-telegram" />
                <span>ANTRO.UZ</span>
            </a>

            <a
                className="social-media-page__section__telegram"
                href="https://t.me/anthropubhub"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="fa-brands fa-telegram" />
                <span>Anthropubhub</span>
            </a>

            <a
                className="social-media-page__section__facebook"
                href="https://www.facebook.com/people/Institute-of-Anthropology-Uzbekistan-Academy-of-Sciences/61595516908701/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="fa-brands fa-facebook" />
                <span>Facebook</span>
            </a>

            <a
                className="social-media-page__section__instagram"
                href="https://www.instagram.com/iauas2019/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="fa-brands fa-instagram" />
                <span>Instagram</span>
            </a>
        </section>
    );
}
