function getCheckboxes() {
  return document.querySelectorAll('input[type="checkbox"][name="assignment"]');
}
function onItemHover(cb) {
  var wrapper = cb.parentElement;
  wrapper.classList.add('hovered');
}

function onItemOut(cb) {
  var wrapper = cb.parentElement;
  wrapper.classList.remove('hovered');
}

function submitAssignments() {
  var fieldset = document.getElementById('assignmentFieldset');
  var resultBody = document.getElementById('resultBody');

  var checkboxes = getCheckboxes();
  var selectedAssignments = [];

  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      selectedAssignments[selectedAssignments.length] = checkboxes[i].value;
    }
  }
  for (var j = 0; j < checkboxes.length; j++) {
    var wrapper = checkboxes[j].parentElement;

    wrapper.classList.remove('selected');
    wrapper.classList.remove('unselected');

    if (checkboxes[j].checked) {
      wrapper.classList.add('selected');
    } else {
      wrapper.classList.add('unselected');
    }
  }
  var validationMessage = '';
  var runOnce = 0;

  do {
    if (selectedAssignments.length === 0) {
      validationMessage = '⚠ Please select at least one assignment before submitting.';
    }
    runOnce = runOnce + 1;
  } while (selectedAssignments.length === 0 && runOnce < 1);

  // If none selected: fieldset border red, show warning
  if (selectedAssignments.length === 0) {
    fieldset.classList.add('fieldset-error');
    fieldset.classList.remove('fieldset-ok');

    resultBody.innerHTML = "<div class='warn'>" + validationMessage + "</div>";
    return;
  }

  // If some selected: fieldset border green
  fieldset.classList.remove('fieldset-error');
  fieldset.classList.add('fieldset-ok');
  var totalSubmitted = 0;
  var idx = 0;

  while (idx < selectedAssignments.length) {
    totalSubmitted = totalSubmitted + 1;
    idx = idx + 1;
  }
  var listHTML = '<ul>';

  for (var k = 0; k < selectedAssignments.length; k++) {
    listHTML = listHTML + '<li>' + selectedAssignments[k] + '</li>';
  }

  listHTML = listHTML + '</ul>';

  resultBody.innerHTML =
    "<div class='success'>✅ Submitted Successfully!</div>" +
    "<div style='margin-top:10px;'><b>Selected assignments:</b></div>" +
    listHTML +
    "<div style='margin-top:10px;'><b>Total submitted count:</b> " + totalSubmitted + "</div>";
}

function resetForm() {
  var form = document.getElementById('assignmentForm');
  var fieldset = document.getElementById('assignmentFieldset');
  var resultBody = document.getElementById('resultBody');
  
  form.reset();

  var checkboxes = getCheckboxes();

  for (var i = 0; i < checkboxes.length; i++) {
    var wrapper = checkboxes[i].parentElement;
    wrapper.classList.remove('selected');
    wrapper.classList.remove('unselected');
    wrapper.classList.remove('hovered');
  }

  fieldset.classList.remove('fieldset-error');
  fieldset.classList.remove('fieldset-ok');

  resultBody.innerHTML = 'No submission yet.';
}
