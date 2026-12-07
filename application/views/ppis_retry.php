<?php $this->load->view('templates/header.php'); ?>
<body style="background-color: #f1f1f1;">
<?php $this->load->view('templates/nav.php'); ?>

<div class="container loggedBody" hidden>
	<div class="row">
		<div class="col-md-12">
			<div class="panel panel-primary">
				<div class="panel-heading">
					<h3 class="nav-pills" style="margin-top: 5px; margin-bottom: 5px; font-size: 24px;"><i class="fa fa-repeat"></i> PPIS retry</h3>
				</div>
				<div class="panel-body">
					<p>These dockets were saved on the form. PPIS did not create them. Send them from here so the field office does not enter them again.</p>
					<p id="ppis-retry-note"></p>
					<p>
						<button type="button" class="btn btn-primary" id="ppis-retry-selected">Send selected</button>
						<button type="button" class="btn btn-default" id="ppis-retry-all">Send all waiting</button>
					</p>
					<p class="text-muted">One send includes up to 40 dockets. Click again for any that remain.</p>
					<table class="table table-bordered table-striped">
						<thead>
							<tr>
								<th style="width: 36px;"><input type="checkbox" id="ppis-retry-check-all"></th>
								<th>Docket</th>
								<th>Name</th>
								<th>Field office</th>
								<th>Type</th>
								<th>Why it was not created</th>
								<th>Recorded</th>
							</tr>
						</thead>
						<tbody id="ppis-retry-rows">
							<tr><td colspan="7">Loading...</td></tr>
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</div>
</div>

</body>
<?php $this->load->view('templates/footer.php'); ?>
<script>
(function () {
	var listUrl = "/ppa-cmis-api_origin/wsv1/api/ppis_failed";
	var sendUrl = "/ppa-cmis-api_origin/wsv1/api/ppis_retry";

	function text(value) {
		return $("<div>").text(value == null ? "" : String(value)).html();
	}

	function typeLabel(type) {
		if (type === "PIS_INV_CARRY_OVER") {
			return "Investigation carry-over";
		}
		if (type === "PIS_CSINV_CARRY_OVER") {
			return "Courtesy investigation carry-over";
		}
		return type || "";
	}

	function loadList(prefix) {
		$("#ppis-retry-rows").html("<tr><td colspan='7'>Loading...</td></tr>");
		$.wms.executeExternalPost(listUrl, "{}").done(function (result) {
			if (!result || result.status === "ERROR" || result.status === "FAILED") {
				$("#ppis-retry-rows").html("<tr><td colspan='7'>The list could not be loaded.</td></tr>");
				$("#ppis-retry-note").text((result && result.message) ? result.message : "The list could not be loaded.");
				return;
			}
			var rows = result.rows ? result.rows : [];
			var waiting = rows.length ? (rows.length + (rows.length === 1 ? " docket is waiting." : " dockets are waiting.")) : "No dockets are waiting.";
			$("#ppis-retry-note").text(prefix ? (prefix + " " + waiting) : waiting);
			if (!rows.length) {
				$("#ppis-retry-rows").html("<tr><td colspan='7'>No dockets are waiting.</td></tr>");
				return;
			}
			var html = "";
			for (var i = 0; i < rows.length; i++) {
				var row = rows[i];
				var office = row.field_office ? row.field_office : row.field_office_id;
				html += "<tr>"
					+ "<td><input type='checkbox' class='ppis-retry-check' value='" + text(row.id) + "'></td>"
					+ "<td>" + text(row.docket_no) + "</td>"
					+ "<td>" + text(row.full_name) + "</td>"
					+ "<td>" + text(office) + "</td>"
					+ "<td>" + text(typeLabel(row.ppis_type)) + "</td>"
					+ "<td>" + text(row.reason) + "</td>"
					+ "<td>" + text(row.updated_at) + "</td>"
					+ "</tr>";
			}
			$("#ppis-retry-rows").html(html);
		});
	}

	function selectedIds() {
		var ids = [];
		$(".ppis-retry-check:checked").each(function () {
			ids.push(parseInt($(this).val(), 10));
		});
		return ids;
	}

	function send(body) {
		$("#ppis-retry-note").text("Sending to PPIS...");
		$.wms.executeExternalPost(sendUrl, JSON.stringify(body)).done(function (result) {
			var message = (result && result.message) ? result.message : "The send finished.";
			loadList(message);
		});
	}

	$("#ppis-retry-selected").on("click", function () {
		var ids = selectedIds();
		if (!ids.length) {
			$("#ppis-retry-note").text("Choose a docket to send.");
			return;
		}
		send({ids: ids});
	});
	$("#ppis-retry-all").on("click", function () {
		send({all: true});
	});
	$("#ppis-retry-check-all").on("change", function () {
		$(".ppis-retry-check").prop("checked", $(this).prop("checked"));
	});
	loadList();
	$.wms.dashboard.attachPageEvent();
})();
</script>
