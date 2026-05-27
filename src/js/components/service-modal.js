export class ServiceModal {
  constructor(modalElement) {
    this.modal = modalElement;
    this.body = this.modal.querySelector(".modal__body");
  }

  render(serviceData) {
    if (!serviceData) return;

    this.body.innerHTML = this._template(serviceData);

    // background image
    if (serviceData.background) {
      this.body.style.backgroundImage = `url(${serviceData.background})`;
    }
  }

  clear() {
    this.body.innerHTML = "";
    this.body.style.backgroundImage = "";
  }

  _template(data) {
    const currentPath = location.origin + "/wp-content/themes/primelog/assets";
    return `
      <button class="btn-reset modal__close" data-modal-close>
        <svg width="26" height="26">
          <use xlink:href="${currentPath}/img/sprite.svg#cross"></use>
        </svg>
      </button>

      <div class="modal__header">
        <div class="modal__title h2">
          ${data.title}
        </div>

        ${
          data.subtitle
            ? `
          <p class="modal__subtitle">
            ${data.subtitle}
          </p>
        `
            : ""
        }

        ${
          data.description
            ? `
          <p class="modal__desc">
            ${data.description}
          </p>
        `
            : ""
        }
      </div>

      ${
        data.items?.length
          ? `
        <div class="modal__items">
          ${data.items
            .map(
              (item) => `
                <div class="modal__item">
                  <p>${item}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      `
          : ""
      }
    `;
  }
}
