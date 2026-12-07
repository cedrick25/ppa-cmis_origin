
<?php $this->load->view('templates/header.php'); ?>
<style>
  #manual-note { margin: 12px 0 8px; }
  .manual-office { margin: 0 0 14px; }
  .manual-track { height: 24px; border-radius: 4px; background: #e9ecef; overflow: hidden; }
  .manual-bar { height: 24px; width: 0%; background: #337ab7; color: #fff; text-align: center; line-height: 24px; font-size: 12px; font-variant-numeric: tabular-nums; }
  #manual-progress-modal .modal-body { max-height: 70vh; overflow-y: auto; }
  .manual-fold { margin-top: 10px; }
  .manual-fold > a { display: block; font-weight: 700; }
  #manual-add-modal { z-index: 1060; }
</style> 

<body style="background-color: #f1f1f1;">
<?php $this->load->view('templates/nav.php'); ?> 

<div class="container loggedBody" hidden>
	<div class="row">
		<div class="col-md-12">
			<div class="panel panel-default">
				 <div class="panel-body">
				 	
				 	<div class="row hidden">
				 		<div class="col-md-2">
				 		</div>
				 		<div class="col-md-8">

				 			<center>
				                <br>	
				                	<h4>WELCOME <u><b class="loggedUserName"></b></u> TO THE EXPANSION CASE MANAGEMENT INFORMATION SYSTEM! </h4>
			                </center>    
							
				            
		            		<div class="col-lg-12 hidden" style="text-align:justify"><br>
				                <br>Please note that every activity is monitored closely. For any problem in the system, contact <a href="mail:info@centricitgroup.com">AppCentric Solutions Inc.</a> for details. Click the links under NAVIGATION to select operation. It is recommended to logout by clicking the logout button everytime you leave your PC.
		                   	<br> <br>
		                    	If you do not agree with the terms and conditions or you are not <b class="loggedUserName"></b>, please <a class="lnkLogout">logout</a>.
		                 	<br><br>

		                    </div>


				 		</div>
				 		<div class="col-md-2">
				 		</div>
				 	</div>
			 	</div>
		 	</div>
	 	</div>
 	</div>






	<div class="row">
		<div class="col-md-12">
	        <div class="panel panel-primary">
	        	<div class="panel-heading">
	        		<?php 
	        		$current_form = "Form 21 - ";
	        		$current_table = "Caseload Summary";
	        		$current_type = "Parole/Executive Clemency ";
	        		$current_link = "#form21modal";
	        		$widget = "";
	        		$widget = "widget_filter_migration.php";

	        		
	        		?>
	            	<span class="font_20"><u><a href="#" class="text-white"  data-toggle="modal" data-target="<?= $current_link; ?>"><?= $current_type; ?>Caseload</a></u> > Migration</span>
	          	</div>
	          	<div class="panel-body">


	          			<?php $this->load->view('widgets/'.$widget); ?>
	          			<p id="manual-note"></p> 
	          		 
	          			<div class="form_loader hidden"><h2><i class="fa fa-refresh fa-spin fa-1x fa-fw spin"></i> Processing.... </h2></div>
	          			<div class="result_form">

						<?php 
						if(isset($_GET['form'])){
							$form = $_GET['form'];

							#$this->load->view('forms-control/'.$form.'.php');

							?>

							<?php
							
							

							
						}
						?>
						</div>
					
				</div>
			</div>
		</div>
	</div>



		



</div>

<div class="modal fade" id="manual-progress-modal" role="dialog" data-backdrop="static" data-keyboard="false">
	<div class="modal-dialog">
		<div class="modal-content">
			<div class="modal-header tb-header">
				<button type="button" class="close" data-dismiss="modal">&times;</button>
				<h4 class="modal-title"><b>Migration progress</b></h4>
			</div>
			<div class="modal-body">
				<p class="text-muted">Leave this window open.</p>
				<p id="manual-progress-note"></p>
				<p id="manual-idle" class="text-muted" style="display:none;">No field office is running.</p>
				<div id="manual-rows"></div>
				<div id="manual-queued-wrap" class="manual-fold" style="display:none;">
					<a data-toggle="collapse" href="#manual-queued">Queued (<span class="manual-fold-count">0</span>)</a>
					<div id="manual-queued" class="collapse"></div>
				</div>
				<div id="manual-done-wrap" class="manual-fold" style="display:none;">
					<a data-toggle="collapse" href="#manual-done">Completed (<span class="manual-fold-count">0</span>)</a>
					<div id="manual-done" class="collapse"></div>
				</div>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-primary" id="manual-add-office-btn">Add Field Office</button>
				<button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
			</div>
		</div>
	</div>
</div>

<div class="modal fade" id="manual-add-modal" role="dialog" data-backdrop="static" data-keyboard="false">
	<div class="modal-dialog">
		<div class="modal-content">
			<div class="modal-header tb-header">
				<button type="button" class="close" data-dismiss="modal">&times;</button>
				<h4 class="modal-title"><b>Add Field Office</b></h4>
			</div>
			<div class="modal-body">
				<p id="manual-add-message"></p>
				<div class="form-group" style="margin-bottom:0;">
					<b>Field Office:</b><br/>
					<select class="form-control" id="manual-add-office"></select>
				</div>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-default" data-dismiss="modal">Cancel</button>
				<button type="button" class="btn btn-primary" id="manual-add-confirm">Add</button>
			</div>
		</div>
	</div>
</div>

</body>
<?php $this->load->view('templates/footer.php'); ?> 

<script type="text/javascript">
	$( window ).ready(function() {
        setTimeout(function () {
    		$.wms.dashboard.attachPageEvent();
    		$.wms.modal.attachModalEvent();

    		$(".loading-data").fadeOut();

    		$('.filter-modal select').css('width', '100%')
    		
    		$.wms.widget.attachWidgetEvent();

    		function manualOfficeSelect(select, parent) {
    			if (select.hasClass("select2-hidden-accessible")) {
    				select.select2("destroy");
    			}
    			var options = { width: "100%" };
    			if (parent) {
    				options.dropdownParent = parent;
    			} else {
    				options.placeholder = "Select field office";
    			}
    			select.select2(options);
    		}
    		manualOfficeSelect($("#filter_office"));
    		
    		var manualPlans = {
    			"btn-migrate": {chain: true},
    			"btn-F5T1": {form: "F5", step: 0},
    			"btn-F5T3": {form: "F5", step: 1},
    			"btn-F5T5": {form: "F5", step: 2},
    			"btn-F5T7": {form: "F5", step: 3},
    			"btn-F5T10": {form: "F5", step: 4},
    			"btn-F5T12": {form: "F5", step: 5},
    			"btn-F21T1": {form: "F21", step: 0},
    			"btn-F21T3": {form: "F21", step: 1},
    			"btn-F21T5": {form: "F21", step: 2},
    			"btn-F21T7_PARDON": {form: "F21", step: 3},
    			"btn-F21T7_PAROL": {form: "F21", step: 4},
    			"btn-F21T10_PARDON": {form: "F21", step: 5},
    			"btn-F21T10_PAROL": {form: "F21", step: 6},
    			"btn-F21T12_PARDON": {form: "F21", step: 7},
    			"btn-F21T12_PAROL": {form: "F21", step: 8},
    			"btn-F21T14_PARDON": {form: "F21", step: 9},
    			"btn-F21T14_PAROL": {form: "F21", step: 10}
    		};
    		var manualButtonSelector = "." + Object.keys(manualPlans).join(", .");
    		var manualJobs = {};
    		var manualSeq = 0;
    		var manualSession = null;

    		function manualNote(text) {
    			$("#manual-note").text(text || "");
    		}

    		function manualActiveCount() {
    			var count = 0;
    			for (var field in manualJobs) {
    				if (manualJobs[field] && !manualJobs[field].done) {
    					count += 1;
    				}
    			}
    			return count;
    		}

    		function manualShowProgress() {
    			$("#manual-progress-modal").modal({backdrop: "static", keyboard: false, show: true});
    		}

    		function manualEnsureRow(field) {
    			var job = manualJobs[field];
    			if (!job.rowId) {
    				manualSeq += 1;
    				job.rowId = "manual-office-" + manualSeq;
    				var row = $("<div class='manual-office'></div>").attr("id", job.rowId);
    				row.append($("<p class='manual-status'></p>"));
    				row.append($("<div class='manual-track'></div>").append(
    					$("<div class='manual-bar' role='progressbar' aria-valuemin='0' aria-valuemax='100' aria-valuenow='0'></div>").text("0%")
    				));
    				$("#manual-rows").append(row);
    			}
    			return $("#" + job.rowId);
    		}

    		function manualFold(wrap, body) {
    			var count = $(body).children().length;
    			$(wrap).toggle(count > 0);
    			$(wrap).find(".manual-fold-count").text(count);
    		}

    		function manualKeepVisible(job) {
    			if (!job.queued) {
    				return true;
    			}
    			var running = false;
    			for (var name in manualJobs) {
    				var other = manualJobs[name];
    				if (other && other.field !== job.field && !other.done && !other.queued) {
    					running = true;
    				}
    			}
    			return !running && (job.position || 1) <= 1;
    		}

    		function manualPlace(field) {
    			var job = manualJobs[field];
    			var row = $("#" + job.rowId);
    			var bucket = "#manual-rows";
    			if (job.done) {
    				bucket = "#manual-done";
    			} else if (job.queued && !manualKeepVisible(job)) {
    				bucket = "#manual-queued";
    			}
    			if (row.parent().is(bucket) === false) {
    				$(bucket).append(row);
    			}
    		}

    		function manualReflow() {
    			for (var name in manualJobs) {
    				if (manualJobs[name] && manualJobs[name].rowId) {
    					manualPlace(name);
    				}
    			}
    			manualFold("#manual-queued-wrap", "#manual-queued");
    			manualFold("#manual-done-wrap", "#manual-done");
    			$("#manual-idle").toggle($("#manual-rows").children().length === 0 && $("#manual-queued").children().length === 0);
    		}

    		function manualSetRow(field, pct, label, color) {
    			var row = manualEnsureRow(field);
    			row.find(".manual-bar").css({width: pct + "%", background: color || "#337ab7"}).text(pct + "%").attr("aria-valuenow", pct);
    			row.find(".manual-status").text(label);
    			manualReflow();
    		}

    		function manualFraction(result) {
    			if (!result || !(result.total > 0)) {
    				return 0;
    			}
    			var inner = 0;
    			if (!result.tableFinished && result.sliceTotal > 0) {
    				inner = Math.min(1, (result.sliceDone || 0) / result.sliceTotal);
    			}
    			return ((result.done || 0) + (result.tableFinished ? 0 : inner)) / result.total;
    		}

    		function manualPercentFor(form, onlyStep, result) {
    			var frac = manualFraction(result);
    			var pct;
    			if (typeof onlyStep === "number") {
    				pct = Math.round(frac * 100);
    			} else if (form === "F21") {
    				pct = Math.round(((6 + (frac * 11)) / 17) * 100);
    			} else {
    				pct = Math.round(((frac * 6) / 17) * 100);
    			}
    			if (pct < 0) {
    				return 0;
    			}
    			if (pct > 100) {
    				return 100;
    			}
    			return pct;
    		}

    		function manualOfficeFrom(option) {
    			var field = $.trim(option.val() || "");
    			var officeId = $.trim(String(option.data("id") || ""));
    			if (!field || field === "ALL" || officeId === "ALL") {
    				return null;
    			}
    			return {field: field, officeId: officeId};
    		}

    		function manualLaunch(plan, office, date) {
    			manualSession = {plan: plan, date: date};
    			if (plan.chain) {
    				manualStart("F5", null, office.field, date, office.officeId, true);
    			} else {
    				manualStart(plan.form, plan.step, office.field, date, office.officeId, true);
    			}
    			if (manualActiveCount() >= 3) {
    				manualJobs[office.field].queued = true;
    				$("#manual-progress-note").text(office.field + " is queued. From this office on, further field offices wait in line and start when a running office finishes.");
    				manualSetRow(office.field, 0, office.field + " — Queued. This office starts when a running office finishes.", "#f0ad4e");
    			}
    			manualShowProgress();
    		}

    		function manualStart(form, onlyStep, field, date, officeId, fresh) {
    			var existing = manualJobs[field] || {};
    			var same = !fresh && existing.form === form && existing.onlyStep === onlyStep && existing.field === field && existing.date === date && !existing.done;
    			var runId = same ? existing.runId : "";
    			manualJobs[field] = {
    				form: form,
    				onlyStep: onlyStep,
    				field: field,
    				date: date,
    				runId: runId,
    				done: false,
    				queued: fresh ? false : !!existing.queued,
    				misses: fresh ? 0 : (existing.misses || 0),
    				pct: fresh ? 0 : (existing.pct || 0),
    				rowId: existing.rowId || ""
    			};
    			var endpoint = form === "F21" ? "migrate_trigger_f21" : "migrate_trigger";
    			if (fresh) {
    				manualSetRow(field, 0, field + " — Starting carry over...", "#337ab7");
    			}
    			__runCmisCarryOver(
    				__carryOverWorkUrl("wsv1/api/" + endpoint + "?submit=yes"),
    				"/ppa-cmis-api_origin/wsv1/api/" + endpoint + "?submit=yes",
    				{field_office: field, Y_M: date, officeId: officeId},
    				{
    					onlyStep: onlyStep,
    					runId: runId || undefined,
    					storageKey: "cmis-carry:" + field + ":" + date + ":" + form + ":" + (onlyStep === null ? "all" : String(onlyStep)),
    					onRun: function(id) { manualJobs[field].runId = id; },
    					setProgress: function(result, label) {
    						var job = manualJobs[field];
    						var pct = result ? manualPercentFor(form, onlyStep, result) : (job.pct || 0);
    						job.pct = pct;
    						if (label) {
    							job.label = field + " — " + label;
    						}
    						if (result) {
    							job.queued = result.status === "QUEUED";
    							job.position = (typeof result.position === "number") ? result.position : 0;
    						}
    						manualSetRow(field, pct, job.label || (field + " — Starting carry over..."), job.queued ? "#f0ad4e" : "#337ab7");
    					},
    					onFinished: function(result) {
    						var job = manualJobs[field];
    						job.misses += (result && result.ppisMisses) ? result.ppisMisses : 0;
    						if (onlyStep === null && form === "F5") {
    							job.done = false;
    							job.queued = false;
    							job.pct = Math.round((6 / 17) * 100);
    							manualSetRow(field, job.pct, field + " — Form 5 complete. Starting Form 21...", "#337ab7");
    							manualStart("F21", null, field, date, officeId, false);
    							return;
    						}
    						job.done = true;
    						job.queued = false;
    						var message = field + " — Carry over finished.";
    						if (job.misses === 1) {
    							message += " 1 docket was not created in PPIS.";
    						} else if (job.misses > 1) {
    							message += " " + job.misses + " dockets were not created in PPIS.";
    						}
    						manualSetRow(field, 100, message, "#5cb85c");
    					},
    					onError: function(message) {
    						var job = manualJobs[field];
    						job.done = true;
    						job.queued = false;
    						manualSetRow(field, job.pct || 0, field + " — " + (message || "Carry over failed. Dockets already copied were saved."), "#d9534f");
    					}
    				}
    			);
    		}

    		$(manualButtonSelector).unbind("click").on("click", function() {
    			var plan = null;
    			var className = this.className.split(/\s+/);
    			for (var i = 0; i < className.length; i++) {
    				if (manualPlans[className[i]]) {
    					plan = manualPlans[className[i]];
    				}
    			}
    			if (!plan) {
    				return;
    			}
    			var date = $.trim($("#filter_date").val() || "");
    			var office = manualOfficeFrom($("#filter_office option:selected"));
    			if (!office || !/^(19|20)\d{2}-(0[1-9]|1[0-2])$/.test(date)) {
    				manualNote("Choose one field office and a year-month before carry over.");
    				return;
    			}
    			var current = manualJobs[office.field];
    			if (current && !current.done) {
    				manualNote(office.field + " is already in this progress.");
    				manualShowProgress();
    				return;
    			}
    			manualNote("");
    			manualLaunch(plan, office, date);
    		});

    		$("#manual-add-modal").on("hidden.bs.modal", function() {
    			if ($("#manual-progress-modal").is(":visible")) {
    				$("body").addClass("modal-open");
    			}
    		});

    		$("#manual-add-modal").on("show.bs.modal", function() {
    			var open = $(".modal:visible").length;
    			var z = 1050 + (10 * open);
    			$(this).css("z-index", z);
    			setTimeout(function() {
    				$(".modal-backdrop").not(".modal-stack").last().css("z-index", z - 1).addClass("modal-stack");
    			}, 0);
    		});

    		$("#manual-add-office-btn").on("click", function() {
    			var taken = {};
    			for (var field in manualJobs) {
    				if (manualJobs[field] && !manualJobs[field].done) {
    					taken[field] = true;
    				}
    			}
    			var select = $("#manual-add-office");
    			if (select.hasClass("select2-hidden-accessible")) {
    				select.select2("destroy");
    			}
    			select.empty();
    			$("#filter_office option").each(function() {
    				var office = manualOfficeFrom($(this));
    				if (!office || taken[office.field]) {
    					return;
    				}
    				var copy = $(this).clone();
    				copy.removeAttr("data-select2-id");
    				select.append(copy);
    			});
    			var queued = manualActiveCount() >= 2;
    			var message = "You can add another field office to the current progress. Choose the office below. It will show in this progress window.";
    			if (queued) {
    				message = "You can add another field office to the current progress. Two offices are already running, so this office and every office after it are queued. They start on their own when a running office finishes. Leave this window open.";
    			}
    			if (!select.children().length) {
    				message = "Every field office is already in this progress.";
    			}
    			$("#manual-add-message").text(message);
    			$("#manual-add-confirm").prop("disabled", !select.children().length);
    			if (select.children().length) {
    				manualOfficeSelect(select, $("#manual-add-modal"));
    			}
    			$("#manual-add-modal").modal({backdrop: "static", keyboard: false, show: true});
    		});

    		$("#manual-add-confirm").on("click", function() {
    			if (!manualSession) {
    				return;
    			}
    			var office = manualOfficeFrom($("#manual-add-office option:selected"));
    			var date = $.trim($("#filter_date").val() || "") || manualSession.date;
    			if (!office || !/^(19|20)\d{2}-(0[1-9]|1[0-2])$/.test(date)) {
    				$("#manual-add-message").text("Choose a field office. The year-month on the page must still be set.");
    				return;
    			}
    			var current = manualJobs[office.field];
    			if (current && !current.done) {
    				$("#manual-add-message").text(office.field + " is already in this progress.");
    				return;
    			}
    			manualLaunch(manualSession.plan, office, date);
    			$("#manual-add-modal").modal("hide");
    		});
        }, 200);
   });
</script>