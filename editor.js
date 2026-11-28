// Use the same light/dark theme the visitor picked on the portfolio page.
try { if (localStorage.getItem("portfolioTheme") === "dark") document.body.classList.add("dark"); } catch (error) { /* default light theme */ }

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");
    if (email.toLowerCase() === "rajarshigolder1@gmail.com" && password === "portfolio123") {
      sessionStorage.setItem("portfolioEditorAuthenticated", "true");
      window.location.href = "editor.html";
    } else {
      message.textContent = "Incorrect email or password.";
    }
  });
}

const editorForm = document.getElementById("portfolioEditor");
if (editorForm) {
  if (sessionStorage.getItem("portfolioEditorAuthenticated") !== "true") {
    window.location.href = "login.html";
  } else {
    const data = loadPortfolioData();

    Object.entries(data).forEach(([key, value]) => {
      const field = editorForm.elements.namedItem(key);
      if (field && field.type !== "file" && typeof value === "string") field.value = value;
    });

    const escapeHtml = value => {
      const span = document.createElement("span");
      span.textContent = value || "";
      return span.innerHTML;
    };

    const markUnsaved = () => {
      const saveMessage = document.getElementById("saveMessage");
      if (saveMessage) saveMessage.textContent = "Unsaved changes";
    };

    function updateCalculatedStats() {
      const stats = document.getElementById("calculatedStats");
      if (!stats) return;
      stats.innerHTML = [
        `Projects: ${data.projects.length}`,
        `Interests: ${data.services.length}`,
        `Skill groups: ${data.skills.length}`,
        `Certifications: ${data.certifications.length}`
      ].map(text => `<span>${text}</span>`).join("");
    }

    // Generic editable list: one card per item, one input per field.
    function setupList({ key, containerId, addId, label, fields }) {
      const container = document.getElementById(containerId);
      const items = data[key];
      function render() {
        container.innerHTML = "";
        items.forEach((item, index) => {
          const card = document.createElement("article");
          card.className = "managed-project";
          card.innerHTML = `
            <div class="managed-project-header"><strong>${label} ${index + 1}</strong><button class="remove-item secondary-button" type="button">Remove</button></div>
            <div class="managed-project-grid">
              ${fields.map(field => field.multiline
                ? `<label class="full-width">${field.label}<textarea data-field="${field.name}" rows="3">${escapeHtml(item[field.name])}</textarea></label>`
                : `<label${field.wide ? ' class="full-width"' : ""}>${field.label}<input data-field="${field.name}" value="${escapeHtml(item[field.name])}"${field.placeholder ? ` placeholder="${field.placeholder}"` : ""}></label>`).join("")}
            </div>`;
          container.appendChild(card);
          card.querySelectorAll("[data-field]").forEach(input => {
            input.addEventListener("input", event => { item[event.target.dataset.field] = event.target.value; });
          });
          card.querySelector(".remove-item").addEventListener("click", () => {
            items.splice(index, 1);
            render();
            updateCalculatedStats();
            markUnsaved();
          });
        });
      }
      render();
      document.getElementById(addId).addEventListener("click", () => {
        items.push(Object.fromEntries(fields.map(field => [field.name, ""])));
        render();
        updateCalculatedStats();
      });
    }

    setupList({ key: "socialLinks", containerId: "socialList", addId: "addSocialLink", label: "Link", fields: [
      { name: "label", label: "Platform / label", placeholder: "LinkedIn" },
      { name: "url", label: "Link URL", placeholder: "https://..." }
    ] });
    setupList({ key: "services", containerId: "serviceList", addId: "addService", label: "Interest", fields: [
      { name: "title", label: "Title" },
      { name: "icon", label: "Icon (symbol)", placeholder: "✦" },
      { name: "description", label: "Description", multiline: true }
    ] });
    setupList({ key: "education", containerId: "educationList", addId: "addEducation", label: "Education", fields: [
      { name: "level", label: "Level", placeholder: "SSC / HSC / University" },
      { name: "institution", label: "Institution" },
      { name: "study", label: "Degree / group", wide: true },
      { name: "result", label: "Result", placeholder: "GPA 5.00 / 5" },
      { name: "year", label: "Board / year", placeholder: "Dhaka Board, 2017" }
    ] });
    setupList({ key: "skills", containerId: "skillList", addId: "addSkill", label: "Skill group", fields: [
      { name: "title", label: "Group name", placeholder: "Operating Systems" },
      { name: "items", label: "Skills (comma separated)", placeholder: "Windows, Linux" }
    ] });
    setupList({ key: "certifications", containerId: "certificationList", addId: "addCertification", label: "Certification", fields: [
      { name: "title", label: "Certificate", placeholder: "IELTS" },
      { name: "score", label: "Score / grade", placeholder: "Band 6.5" },
      { name: "issuer", label: "Issued by", wide: true },
      { name: "date", label: "Date", placeholder: "August 2022" }
    ] });
    setupList({ key: "hobbies", containerId: "hobbyList", addId: "addHobby", label: "Hobby", fields: [
      { name: "title", label: "Title" },
      { name: "icon", label: "Icon (symbol)", placeholder: "◉" },
      { name: "description", label: "Description", multiline: true }
    ] });

    const projectList = document.getElementById("projectList");
    function renderProjects() {
      projectList.innerHTML = "";
      data.projects.forEach((project, index) => {
        const card = document.createElement("article");
        card.className = "managed-project";
        card.innerHTML = `
          <div class="managed-project-header"><strong>Project ${index + 1}</strong><button class="remove-item secondary-button" type="button">Remove</button></div>
          <div class="managed-project-grid">
            <label>Project title<input class="project-title" value="${escapeHtml(project.title)}" required></label>
            <label>Category / technology<input class="project-category" value="${escapeHtml(project.category)}"></label>
            <label class="full-width">Description<textarea class="project-description" rows="4" required>${escapeHtml(project.description)}</textarea></label>
            <label>Project link<input class="project-link" type="url" value="${escapeHtml(project.link)}" placeholder="https://..."></label>
            <label>Project image URL<input class="project-image-url" value="${escapeHtml(project.image)}" placeholder="https://..."></label>
            <label class="full-width">Upload project image<input class="project-image-file" type="file" accept="image/*"></label>
          </div>`;
        projectList.appendChild(card);

        const fileInput = card.querySelector(".project-image-file");
        fileInput.addEventListener("change", () => {
          const file = fileInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            project.image = reader.result;
            card.querySelector(".project-image-url").value = reader.result;
          };
          reader.readAsDataURL(file);
        });

        card.querySelector(".remove-item").addEventListener("click", () => {
          data.projects.splice(index, 1);
          renderProjects();
          updateCalculatedStats();
          markUnsaved();
        });
        card.querySelector(".project-title").addEventListener("input", event => project.title = event.target.value);
        card.querySelector(".project-category").addEventListener("input", event => project.category = event.target.value);
        card.querySelector(".project-description").addEventListener("input", event => project.description = event.target.value);
        card.querySelector(".project-link").addEventListener("input", event => project.link = event.target.value);
        card.querySelector(".project-image-url").addEventListener("input", event => project.image = event.target.value);
      });
    }
    renderProjects();
    document.getElementById("addProject").addEventListener("click", () => {
      data.projects.push({ title: "", category: "", description: "", image: "", link: "" });
      renderProjects();
      updateCalculatedStats();
    });

    const portraitFile = editorForm.elements.namedItem("portraitFile");
    portraitFile.addEventListener("change", () => {
      const file = portraitFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        editorForm.elements.namedItem("portrait").value = reader.result;
      };
      reader.readAsDataURL(file);
    });

    editorForm.addEventListener("input", markUnsaved);

    editorForm.addEventListener("submit", event => {
      event.preventDefault();
      const fields = Object.fromEntries(new FormData(editorForm).entries());
      delete fields.portraitFile;
      const updated = { ...data, ...fields };
      const saveMessage = document.getElementById("saveMessage");
      try {
        localStorage.setItem("portfolioData", JSON.stringify(updated));
        saveMessage.textContent = "Saved successfully. Your portfolio has been updated.";
      } catch (error) {
        saveMessage.textContent = "Could not save: the browser's storage is full. Use smaller uploaded images, or an image URL / file name instead.";
      }
    });

    document.getElementById("resetButton").addEventListener("click", () => {
      if (!confirm("Discard all saved changes and go back to the default portfolio content?")) return;
      try { localStorage.removeItem("portfolioData"); } catch (error) { /* nothing saved */ }
      window.location.reload();
    });

    document.getElementById("logoutButton").addEventListener("click", () => {
      sessionStorage.removeItem("portfolioEditorAuthenticated");
      window.location.href = "login.html";
    });

    updateCalculatedStats();
  }
}
