let formBuilder = {
    title: "",
    submitUrl: "/submit-form",
    fields: [],
};

let selectedFieldId = null;

$(document).ready(function () {
    const savedForm = localStorage.getItem("formBuilder");

    if (savedForm) {
        formBuilder = JSON.parse(savedForm);

        $("#formTitle").val(formBuilder.title || "");

        $("#titleCounter").text((formBuilder.title || "").length + " / 200");
    }

    $("#formTitle").on("input", function () {
        let value = $(this).val();
        formBuilder.title = value;
        $("#titleCounter").text(value.length + " / 200");
        saveForm();
    });
    renderFieldPalette();
    initDragDrop();
    renderCanvas();
});

const fieldTypes = [
    { type: "text", label: "Text Input" },
    { type: "textarea", label: "Text Area" },
    { type: "number", label: "Number Input" },
    { type: "email", label: "Email Input" },
    { type: "phone", label: "Phone Input" },
    { type: "dropdown", label: "Dropdown" },
    { type: "radio", label: "Radio Buttons" },
    { type: "checkbox", label: "Checkboxes" },
    { type: "date", label: "Date Picker" },
    { type: "file", label: "File Upload" },
    { type: "title", label: "Title" },
    { type: "description", label: "Description" },
    { type: "newline", label: "New Line" },
    { type: "pagebreak", label: "Page Break" },
    { type: "hidden", label: "Hidden Field" },
    { type: "state", label: "State" },
    { type: "city", label: "City" },
    { type: "state_city", label: "State & City" },
];

function renderFieldPalette() {
    let html = "";

    fieldTypes.forEach((field) => {
        html += `
            <div class="col-md-6 mb-2">
                <div
                    class="card field-tile"
                    draggable="true"
                    data-type="${field.type}"
                >
                    <div class="card-body text-center p-2">
                        ${field.label}
                    </div>
                </div>
            </div>
        `;
    });

    $("#fieldPalette").html(html);
}

function initDragDrop() {
    $(document).on("dragstart", ".field-tile", function (e) {
        e.originalEvent.dataTransfer.setData("fieldType", $(this).data("type"));
    });

    const canvas = document.getElementById("dropCanvas");

    canvas.addEventListener("dragover", function (e) {
        e.preventDefault();
    });

    canvas.addEventListener("drop", function (e) {
        e.preventDefault();

        const type = e.dataTransfer.getData("fieldType");

        addField(type);
    });
}

function addField(type) {
    if (!type) {
        return;
    }

    const field = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        type: type,
        label: getDefaultLabel(type),
        placeholder: "",
        required: false,
        cssClass: "",
        defaultValue: "",
        options:
            type === "dropdown" || type === "radio" || type === "checkbox"
                ? ["Option 1", "Option 2"]
                : [],
    };

    formBuilder.fields.push(field);
    saveForm();
    renderCanvas();
}

function getDefaultLabel(type) {
    return type.replace(/_/g, " ").replace(/\b\w/g, function (c) {
        return c.toUpperCase();
    });
}

function getFieldPreview(field) {
    switch (field.type) {
        case "text":
            return `
                <input
                    type="text"
                    class="form-control ${field.cssClass || ""}"
                    placeholder="${field.placeholder || ""}"
                    minlength="${field.min || ""}"
                    maxlength="${field.max || ""}"
                    value="${field.defaultValue || ""}"
                >
            `;

        case "textarea":
            return `
                <textarea
                    class="form-control ${field.cssClass || ""}"
                    placeholder="${field.placeholder || ""}"
                    minlength="${field.min || ""}"
                    maxlength="${field.max || ""}">
                </textarea>
            `;

        case "number":
            return `
                <input
                    type="number"
                    class="form-control ${field.cssClass || ""}"
                    placeholder="${field.placeholder || ""}"
                    value="${field.defaultValue || ""}"
                >
            `;

        case "email":
            return `
                <input
                    type="email"
                    class="form-control ${field.cssClass || ""}"
                    placeholder="${field.placeholder || ""}"
                    value="${field.defaultValue || ""}"
                >
            `;

        case "phone":
            return `
                <input
                    type="tel"
                    class="form-control ${field.cssClass || ""}"
                    placeholder="${field.placeholder || ""}"
                >
            `;

        case "date":
            return `
                <input
                    type="date"
                    class="form-control ${field.cssClass || ""}"
                >
            `;

        case "file":
            return `
                <input
                    type="file"
                    class="form-control ${field.cssClass || ""}"
                >
            `;
        case "dropdown":
            let options = "";

            field.options.forEach((option) => {
                options += `
                    <option>
                        ${option}
                    </option>
                `;
            });

            return `
                <select class="form-control ${field.cssClass || ""}">
                    ${options}
                </select>
            `;
            case "radio":
                let radios = "";
            
                field.options.forEach((option, index) => {
                    radios += `
                        <div class="form-check">
                            <input
                                class="form-check-input"
                                type="radio"
                                name="radio_${field.id}"
                                id="radio_${field.id}_${index}"
                            >
            
                            <label
                                class="form-check-label"
                                for="radio_${field.id}_${index}"
                            >
                                ${option}
                            </label>
                        </div>
                    `;
                });
            
                return radios;

                case "checkbox":
                    let checkboxes = "";
                
                    field.options.forEach((option, index) => {
                        checkboxes += `
                            <div class="form-check">
                                <input
                                    class="form-check-input"
                                    type="checkbox"
                                    id="checkbox_${field.id}_${index}"
                                >
                
                                <label
                                    class="form-check-label"
                                    for="checkbox_${field.id}_${index}"
                                >
                                    ${option}
                                </label>
                            </div>
                        `;
                    });
                
                    return checkboxes;

        case "title":
            return `
                <h4 class="${field.cssClass || ""}">
                    ${field.label}
                </h4>
            `;
        case "description":
            return `
                <p class="text-muted ${field.cssClass || ""}">
                    ${field.defaultValue || "Description"}
                </p>
        `;
        case "newline":
            return `
            <hr>
        `;
        case "pagebreak":
            return `
                <div class="alert alert-secondary">
                    Page Break
                </div>
         `;
        case "hidden":
            return `
                <input
                    type="hidden"
                    value="${field.defaultValue || ""}"
                >

                <small class="text-muted">
                    Hidden Field
                </small>
            `;
        case "state":
            return `
                <select class="form-control ${field.cssClass || ""}">
                    <option>Select State</option>
                </select>
            `;
        case "city":
            return `
            <select class="form-control ${field.cssClass || ""}">
                <option>Select City</option>
            </select>
        `;
        case "state_city":
            return `
                <div class="row">

                    <div class="col-md-6">
                        <select class="form-control ${field.cssClass || ""}">
                            <option>State</option>
                        </select>
                    </div>

                    <div class="col-md-6">
                        <select class="form-control ${field.cssClass || ""}">
                            <option>City</option>
                        </select>
                    </div>

                </div>
           `;
        default:
            return "";
    }
}

function renderCanvas() {
    if (formBuilder.fields.length === 0) {
        $("#dropCanvas").html(`
            <div id="emptyState">
                Drag elements from the right panel
                to build your form →
            </div>
        `);
        return;
    }

    let html = "";
    formBuilder.fields.forEach((field) => {
        html += `
            <div class="card mb-3 field-card" data-id="${field.id}">
                <div class="card-body">
                    <div class="d-flex justify-content-between">
                        <div>
                           <label class="font-weight-bold">
                                ${field.label}
                                ${
                                    field.required
                                        ? '<span class="text-danger">*</span>'
                                        : ""
                                }
                            </label>
                            ${getFieldPreview(field)}
                            ${
                                field.placeholder
                                    ? `
                                <div class="small text-info">
                                    Placeholder:
                                    ${field.placeholder}
                                </div>
                            `
                                    : ""
                            }
                        </div>
                        <div>
                            <button
                                class="btn btn-sm btn-light move-field"
                                data-id="${field.id}">
                                <i class="fa fa-arrows"></i>
                            </button>
                            <button
                                class="btn btn-sm btn-info edit-field"
                                data-id="${field.id}">
                                <i class="fa fa-pencil"></i>
                            </button>
                            <button
                                class="btn btn-sm btn-warning duplicate-field"
                                data-id="${field.id}">
                                <i class="fa fa-copy"></i>
                            </button>
                            <button
                                class="btn btn-sm btn-danger delete-field"
                                data-id="${field.id}">
                                <i class="fa fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    $("#dropCanvas").html(html);
    initializeCanvasSorting();
}

$(document).on("click", "#addFieldsTab", function (e) {
    e.preventDefault();

    $("#addFieldsPanel").show();
    $("#fieldOptionsPanel").hide();

    $("#addFieldsTab").addClass("active");
    $("#fieldOptionsTab").removeClass("active");
});

$(document).on("click", "#fieldOptionsTab", function (e) {
    e.preventDefault();

    $("#addFieldsPanel").hide();
    $("#fieldOptionsPanel").show();

    $("#fieldOptionsTab").addClass("active");
    $("#addFieldsTab").removeClass("active");
});

$(document).on("click", ".delete-field", function () {
    const id = $(this).data("id");

    formBuilder.fields = formBuilder.fields.filter((field) => field.id != id);

    if (selectedFieldId == id) {
        selectedFieldId = null;

        $("#fieldOptionsPanel").html(`
                    <p class="text-muted">
                        Select a field
                        to edit
                    </p>
                `);

        $("#fieldOptionsTab").removeClass("active");

        $("#addFieldsTab").addClass("active");

        $("#fieldOptionsPanel").hide();

        $("#addFieldsPanel").show();
    }
    saveForm();
    renderCanvas();
});

$(document).on("click", ".duplicate-field", function () {
    const id = $(this).data("id");

    const index = formBuilder.fields.findIndex((field) => field.id == id);

    const copy = {
        ...formBuilder.fields[index],
        id: Date.now() + Math.floor(Math.random() * 1000),
    };

    formBuilder.fields.splice(index + 1, 0, copy);
    saveForm();
    renderCanvas();
});

let canvasSortable = null;

function initializeCanvasSorting() {
    if (canvasSortable) {
        canvasSortable.destroy();
    }

    canvasSortable = new Sortable(document.getElementById("dropCanvas"), {
        animation: 150,
        handle: ".move-field",
        onEnd: function () {
            const newOrder = [];
            $(".field-card").each(function () {
                const id = $(this).data("id");
                const field = formBuilder.fields.find((f) => f.id == id);
                if (field) {
                    newOrder.push(field);
                }
            });
            formBuilder.fields = newOrder;
        },
    });
}

$(document).on("click", ".edit-field", function () {
    selectedFieldId = $(this).data("id");

    $("#addFieldsPanel").hide();
    $("#fieldOptionsPanel").show();

    $("#addFieldsTab").removeClass("active");
    $("#fieldOptionsTab").addClass("active");

    renderFieldOptions();
});

function renderFieldOptions() {
    const field = formBuilder.fields.find((f) => f.id == selectedFieldId);
    if (!field) return;

    const panel = $("#fieldOptionsPanel");

    panel.html(`
        ${renderLabel(field)}
        ${renderPlaceholder(field)}
        ${renderOptions(field)}
        ${renderRequired(field)}
        ${renderMinMax(field)}
        ${renderCssClass(field)}
        ${renderDefaultValue(field)}
        ${renderRemoveButton()}
    `);
}

function renderLabel(field) {
    return `
        <div class="form-group">
            <label>Label</label>
            <input type="text" class="form-control" id="fieldLabel"  value="${field.label}" >
        </div>`;
}

function renderPlaceholder(field) {
    if (!["text", "email", "number", "textarea"].includes(field.type)) return "";

    return `
        <div class="form-group">
            <label>Placeholder</label>
            <input type="text" class="form-control" id="fieldPlaceholder"
                value="${field.placeholder || ""}">
        </div>
    `;
}

function renderOptions(field) {
    if (!["dropdown", "radio", "checkbox"].includes(field.type)) return "";

    let html = `
        <hr>
        <h6>Options</h6>
        <div id="optionList">
    `;

    field.options.forEach((option, index) => {
        html += `
            <div class="d-flex mb-2">
                <input type="text" class="form-control option-input"
                    data-index="${index}" value="${option}">

                <button type="button"
                    class="btn btn-danger ml-2 remove-option"
                    data-index="${index}">
                    ×
                </button>
            </div>
        `;
    });

    html += `
        </div>
        <button type="button" class="btn btn-primary btn-sm mb-3" id="addOptionBtn">
            Add Option
        </button>
    `;

    return html;
}

function renderRequired(field) {
    return `
        <div class="form-group">
            <label class="font-weight-bold">Required Field</label>
            <div class="form-check">
                <input type="checkbox" class="form-check-input"
                    id="fieldRequired" ${field.required ? "checked" : ""}>

                <label class="form-check-label">
                    Mark this field as required
                </label>
            </div>
        </div>
    `;
}

function renderMinMax(field) {
    if (!["text", "textarea"].includes(field.type)) return "";

    return `
        <div class="form-group">
            <label>Min Characters</label>
            <input type="number" class="form-control" id="fieldMin"
                value="${field.min || ""}">
        </div>

        <div class="form-group">
            <label>Max Characters</label>
            <input type="number" class="form-control" id="fieldMax"
                value="${field.max || ""}">
        </div>
    `;
}

function renderCssClass(field) {
    return `
        <div class="form-group">
            <label>CSS Class</label>
            <input type="text" class="form-control" id="fieldCssClass"
                value="${field.cssClass || ""}">
        </div>
    `;
}

function renderDefaultValue(field) {
    if (!["text", "email", "number", "hidden"].includes(field.type)) return "";

    return `
        <div class="form-group">
            <label>Default Value</label>
            <input type="text" class="form-control" id="fieldDefaultValue"
                value="${field.defaultValue || ""}">
        </div>
    `;
}

function renderRemoveButton() {
    return `
        <button class="btn btn-danger btn-block my-3" id="removeFieldBtn">
            Remove Element
        </button>
    `;
}

$(document).on("input", "#fieldLabel", function () {
    
    const field = formBuilder.fields.find((f) => f.id == selectedFieldId);

    field.label = $(this).val();
    saveForm();
    renderCanvas();
});

$(document).on("input", "#fieldPlaceholder", function () {
    
    const field = formBuilder.fields.find((f) => f.id == selectedFieldId);

    if (!field) return;

    field.placeholder = $(this).val();
    saveForm();
    renderCanvas();
});

$(document).on("change", "#fieldRequired", function () {
   
    const field = formBuilder.fields.find((f) => f.id == selectedFieldId);

    if (!field) return;

    field.required = $(this).is(":checked");
    saveForm();
    renderCanvas();

    $("#requiredText").text(field.required ? "Required" : "Optional");
});

$(document).on("input", "#fieldMin", function () {
    let field = formBuilder.fields.find((f) => f.id == selectedFieldId);

    field.min = $(this).val();
});

$(document).on("input", "#fieldMax", function () {
    let field = formBuilder.fields.find((f) => f.id == selectedFieldId);
    field.max = $(this).val();
});

$(document).on("input", "#fieldCssClass", function () {
    let field = formBuilder.fields.find((f) => f.id == selectedFieldId);
    field.cssClass = $(this).val();
});

$(document).on("input", "#fieldDefaultValue", function () {
   
    let field = formBuilder.fields.find((f) => f.id == selectedFieldId);
    field.defaultValue = $(this).val();
});

$(document).on("click", "#removeFieldBtn", function () {

    $(this).replaceWith(`
        <div id="deleteConfirmBox" class="mb-3">
            <p class="text-danger mb-2">Delete this field? </p>
            <button class="btn btn-danger btn-sm" id="confirmDeleteBtn"> Yes </button>
            <button class="btn btn-secondary btn-sm"  id="cancelDeleteBtn">  No </button>
        </div>
    `);
});

$(document).on("click", "#confirmDeleteBtn", function () {

    formBuilder.fields = formBuilder.fields.filter(
        field => field.id != selectedFieldId
    );

    selectedFieldId = null;
    renderCanvas();

    $("#fieldOptionsPanel").html(
        "<p class='text-muted'>Select a field to configure</p>"
    );
});

$(document).on("click", "#cancelDeleteBtn", function () {

    $("#deleteConfirmBox").replaceWith(`
        <button class="btn btn-danger btn-block my-3" id="removeFieldBtn">
            Remove Element
        </button>
    `);
});

$(document).on("input", ".option-input", function () {
    const field = formBuilder.fields.find((f) => f.id == selectedFieldId);
    const index = $(this).data("index");
    field.options[index] = $(this).val();
    saveForm();
});

$(document).on("click", "#addOptionBtn", function () {
    const field = formBuilder.fields.find((f) => f.id == selectedFieldId);

    field.options.push("New Option");
    saveForm();
    renderFieldOptions();
});

$(document).on("click", ".remove-option", function () {
    const field = formBuilder.fields.find((f) => f.id == selectedFieldId);

    const index = $(this).data("index");
    field.options.splice(index, 1);
    saveForm();
    renderFieldOptions();
});

$("#nextBtn").on("click", function () {
    console.log(JSON.stringify(formBuilder, null, 2));

    alert(JSON.stringify(formBuilder, null, 2));
});

$("#dropCanvas")
    .on("dragenter", function () {
        $(this).addClass("drop-active");
    })
    .on("dragleave drop", function () {
        $(this).removeClass("drop-active");
    });

function saveForm() {
    localStorage.setItem("formBuilder", JSON.stringify(formBuilder));
}

$("#previewBtn").on("click", function () {
    let html = "";

    formBuilder.fields.forEach((field) => {
        html += `<div class="mb-3">
                        <label>
                            ${field.label}
                            ${
                                field.required
                                    ? '<span class="text-danger">*</span>'
                                    : ""
                            }
                        </label>
                        ${getFieldPreview(field)}
                    </div>
                `;
    });

    $("#previewContent").html(html);
    $("#previewModal").modal("show");
});

$(document).on("click", ".close", function () {
    $("#previewModal").modal("hide");
});

$("#dropCanvas").on("dragover", function (e) {
    e.preventDefault();
    $(this).addClass("drag-over");
});

$("#dropCanvas").on("dragleave", function () {
    $(this).removeClass("drag-over");
});

$("#dropCanvas").on("drop", function (e) {
    e.preventDefault();
    $(this).removeClass("drag-over");
});

$("#cancelBtn").on("click", function () {
    selectedFieldId = null;
    $("#fieldOptionsPanel").html("<p>Select a field to edit</p>");
});

