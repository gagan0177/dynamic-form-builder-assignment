@extends('layouts.admin')
@section('content')
<div class="app-content mt-lg-3">
    <div class="side-app">
        <div class="page-header mt-md-5">
            <h4 class="page-title">Form Builder</h4>
        </div>
        <div class="card">
            <div class="card-body">
                <div class="row mb-4">
                    <div class="col-md-8">
                        <label>Form Title</label>
                        <input type="text" id="formTitle" maxlength="200" class="form-control">
                        <small id="titleCounter"> 0 / 200 </small>
                        <div class="mt-2 text-muted"> Submit URL: /submit-form
                        </div>
                    </div>
                </div>
                <ul class="nav nav-tabs mb-4">
                    <li class="nav-item">
                        <a class="nav-link active"> Form Editor</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link"> Settings </a>
                    </li>
                </ul>
                <div class="row">
                    <div class="col-md-8">
                        <div id="dropCanvas" class="drop-canvas p-4" style="min-height:500px">
                            <div id="emptyState">
                                Drag elements from the right panel
                                to build your form →
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card px-4">
                            <ul class="nav nav-tabs mx-0 mb-3">
                                <li class="nav-item">
                                    <a href="#" class="nav-link active" id="addFieldsTab">
                                        Add Fields
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a href="#" class="nav-link" id="fieldOptionsTab">
                                        Field Options
                                    </a>
                                </li>
                            </ul>
                            <div id="addFieldsPanel">
                                <div id="fieldPalette" class="row"></div>
                            </div>
                            <div id="fieldOptionsPanel" style="display:none">
                                Select a field to edit
                            </div>
                        </div>
                    </div>
                </div>
                <div class="d-flex justify-content-between mt-4">
                    <button id="cancelBtn" class="btn btn-outline-secondary">
                        Cancel
                    </button>
                    <button id="nextBtn" class="btn btn-primary">
                        Next
                    </button>
                </div>
                <div class="justify-content-center d-flex">
                    <button class="btn btn-info mt-3 mx-auto" id="previewBtn">
                        Preview Form
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="modal fade" id="previewModal">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">
                    Form Preview
                </h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body" id="previewContent"></div>
        </div>
    </div>
</div>
<div class="toast-container position-fixed top-0 end-0 p-3">
    <div id="deleteToast" class="toast">
        <div class="toast-header">
            <strong class="me-auto">Delete Field</strong>
        </div>
        <div class="toast-body">
            Remove this field?
            <div class="mt-2">
                <button id="confirmDeleteBtn" class="btn btn-danger btn-sm"> Delete</button>
                <button class="btn btn-secondary btn-sm" data-bs-dismiss="toast">
                    Cancel
                </button>
            </div>
        </div>
    </div>
</div>
@endsection

@section('scripts')
<script src="{{ asset('js/form-builder.js') }}"></script>
@endsection