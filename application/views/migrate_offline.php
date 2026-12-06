
<?php $this->load->view('templates/header.php'); ?>
<style>
  #manual-note { margin: 12px 0 8px; }
  .manual-office { margin: 0 0 14px; }
  .manual-track { height: 24px; border-radius: 4px; background: #e9ecef; overflow: hidden; }
  .manual-bar { height: 24px; width: 0%; background: #337ab7; color: #fff; text-align: center; line-height: 24px; font-size: 12px; font-variant-numeric: tabular-nums; }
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
	          			<div id="manual-carry" style="display:none;">
	          				<p id="manual-note"></p>
	          				<div id="manual-rows"></div>
	          			</div> 
	          		 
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



		



</body>
<?php $this->load->view('templates/footer.php'); ?> 

<script type="text/javascript">
	$( window ).ready(function() {
        setTimeout(function () {
    		$.wms.dashboard.attachPageEvent();
    		$.wms.modal.attachModalEvent();

    		$(".loading-data").fadeOut();

    		$('.filter-modal select').css('width', '100%')
    		$("#filter_office").select2({width: "100%", placeholder: "Select field offices"})
    		
    		$.wms.widget.attachWidgetEvent();
    		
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

    		function manualNote(text) {
    			$("#manual-carry").show();
    			$("#manual-note").text(text || "");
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
    			$("#manual-carry").show();
    			return $("#" + job.rowId);
    		}

    		function manualSetRow(field, pct, label, color) {
    			var row = manualEnsureRow(field);
    			row.find(".manual-bar").css({width: pct + "%", background: color || "#337ab7"}).text(pct + "%").attr("aria-valuenow", pct);
    			row.find(".manual-status").text(label);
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

    		function manualOfficeList() {
    			var offices = [];
    			$("#filter_office option:selected").each(function() {
    				var field = $.trim($(this).val() || "");
    				var officeId = $.trim(String($(this).data("id") || ""));
    				if (!field || field === "ALL" || officeId === "ALL") {
    					return;
    				}
    				offices.push({field: field, officeId: officeId});
    			});
    			return offices;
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
    						manualSetRow(field, pct, job.label || (field + " — Starting carry over..."), "#337ab7");
    					},
    					onFinished: function(result) {
    						var job = manualJobs[field];
    						job.misses += (result && result.ppisMisses) ? result.ppisMisses : 0;
    						if (onlyStep === null && form === "F5") {
    							job.done = false;
    							job.pct = Math.round((6 / 17) * 100);
    							manualSetRow(field, job.pct, field + " — Form 5 complete. Starting Form 21...", "#337ab7");
    							manualStart("F21", null, field, date, officeId, false);
    							return;
    						}
    						job.done = true;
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
    			var offices = manualOfficeList();
    			if (!offices.length || !/^(19|20)\d{2}-(0[1-9]|1[0-2])$/.test(date)) {
    				manualNote("Choose a field office and year-month before carry over.");
    				return;
    			}
    			if (!plan.chain && offices.length !== 1) {
    				manualNote("Choose one field office for a single table.");
    				return;
    			}
    			manualNote("");
    			var started = 0;
    			var skipped = 0;
    			for (var n = 0; n < offices.length; n++) {
    				var office = offices[n];
    				var current = manualJobs[office.field];
    				if (current && !current.done) {
    					skipped += 1;
    					continue;
    				}
    				started += 1;
    				if (plan.chain) {
    					manualStart("F5", null, office.field, date, office.officeId, true);
    				} else {
    					manualStart(plan.form, plan.step, office.field, date, office.officeId, true);
    				}
    			}
    			if (skipped) {
    				manualNote(started ? "Offices already in progress were left running." : "Those field offices are already in progress.");
    			}
    		});
        }, 200);
   });
</script>