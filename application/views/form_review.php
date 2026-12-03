<?php $this->load->view('templates/header.php'); ?> 
<style>
  #sortable1, #sortable2, #sortable3 { list-style-type: none; margin: 0; float: left; margin-right: 10px; background: #eee; padding: 5px; width: 100%;}
  #sortable1 li, #sortable2 li, #sortable3 li { margin: 5px; padding: 5px; font-size: 10px; width: 100%; }
  #carryover-processing .alert { margin-bottom: 16px; }
  #carryover-status { margin: 0 0 8px; }
  #carryover-track { height: 24px; border-radius: 4px; background: #e9ecef; overflow: hidden; }
  #carryover-bar { height: 24px; width: 0%; background: #337ab7; color: #fff; text-align: center; line-height: 24px; font-size: 12px; font-variant-numeric: tabular-nums; }
  </style>
<body style="background-color: #f1f1f1;">
<?php $this->load->view('templates/nav.php'); ?> 

  <div class="modal fade" id="modal-approve" role="dialog" data-backdrop="static" data-keyboard="false">
    <div class="modal-dialog">
    
      <div class="modal-content">
        <div class="modal-header tb-header">
          <button type="button" class="close" data-dismiss="modal">&times;</button>
          <h4 class="modal-title"><b><i class="fa fa-check"></i> Approve Form</b></h4>
        </div>
        <div class="modal-body">
            <div class="form-group row">
                <label for="" class="col-sm-12">Are you sure you want to approve this form?</label>
                <span class="hidden sel-id"></span>
            </div>
            <div class="form-group row">
              <label for="" class="col-sm-3">Remarks</label>
              <div class="col-sm-9">
                <input type="text" class="form-control  upperCase" id="remarks_a" placeholder="">
              </div>
            </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-primary" data-dismiss="modal">Cancel</button>
          <button type="button" class="btn btn-success btnApprove" >Confirm  <span class="pull-right modal-loader hidden"><i class="fa fa-refresh fa-spin fa-1x fa-fw spin"></i></span></button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal" id="modal-carryover" role="dialog" data-backdrop="static" data-keyboard="false">
    <div class="modal-dialog">
    
      <div class="modal-content">
        <div class="modal-header tb-header">
          <button type="button" class="close carryover-close" data-dismiss="modal" style="display:none">&times;</button>
          <h4 class="modal-title"><b><i class="fa fa-share"></i> Carry Over </b></h4>
        </div>
        <div class="modal-body">
            <div id="carryover-processing">
              <div class="alert alert-success">
                <strong>Processing!</strong> "Thank you for your patience. We are currently processing your carryover request. Please note that this may take some time due to high demand. We apologize for the delay and appreciate your understanding. If you have any urgent concerns, please feel free to reach out to our customer support team."<br><br>
                "When waiting for processing carryover, please be patient as it may take up to 1 hour to complete, but it could be completed in as little as 5 minutes.. Thank you for your understanding and patience." <i class="fa fa-refresh fa-spin fa-1x fa-fw"></i>
              </div>
			<p id="carryover-status">Starting carry over...</p>
			<div id="carryover-track">
			  <div id="carryover-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">0%</div>
			</div>
			<button type="button" class="btn btn-default" id="carryover-leave" style="display:none;margin-top:12px;">Close</button>
            </div>
            <div id="carryover-error" class="alert alert-danger" style="display:none;margin-bottom:0;"></div>
        </div>
        <div class="modal-footer" id="carryover-footer" style="display:none">
          <button type="button" class="btn btn-primary" id="carryover-retry">Retry carry over</button>
          <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal fade" id="modal-reject" role="dialog" data-backdrop="static" data-keyboard="false">
    <div class="modal-dialog">
    
      <div class="modal-content">
        <div class="modal-header tb-header">
          <button type="button" class="close" data-dismiss="modal">&times;</button>
          <h4 class="modal-title"><b><i class="fa fa-ban"></i> Reject Form</b></h4>
        </div>
        <div class="modal-body">
            <div class="form-group row">
                <label for="" class="col-sm-12">Are you sure you want to reject this form?</label>
                <span class="hidden sel-id"></span>
            </div>
            <div class="form-group row">
              <label for="" class="col-sm-3">Remarks</label>
              <div class="col-sm-9">
                <input type="text" class="form-control  upperCase" id="remarks_r" placeholder="">
              </div>
            </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-primary" data-dismiss="modal">Cancel</button>
          <button type="button" class="btn btn-success btnReject" >Confirm  <span class="pull-right modal-loader hidden"><i class="fa fa-refresh fa-spin fa-1x fa-fw spin"></i></span></button>
        </div>
      </div>
    </div>
  </div>
<div class="container loggedBody" hidden>
    <div class="row">
        <div class="col-md-12">
            <div class="panel panel-default">
                 <div class="panel-body">
                    
                    <div class="row">
                        <!-- <div class="col-md-3">
                            <?php $this->load->view('templates/user_list_nav.php'); ?>
                        </div> -->
                        <div class="col-md-12">


                            <div class="panel panel-primary">
                                <div class="panel-heading"> <h3 class="nav-pills" style="margin-top: 5px; margin-bottom: 5px;   font-size: 18;"><i class="fa fa-list"></i>  CPPO List Review </h3> </div>

                                <div class="panel-body">
                                    <!-- Export: <button class="btn btn-primary btnCSV">CSV</button> <button class="btn btn-primary btnPDF">PDF</button> <button class="btn btn-primary btnXLS">EXCEL</button> -->

                                    <!-- <span class="pull-right "><button class="btn btn-primary" data-toggle="modal" data-target="#modalAdd">Add Report</button></span> -->

                                <br/><br/>
                                    <table id="rlist_table" class="display rlist_table" cellspacing="0" width="100%">
                                        <thead>
                                            <tr>
                                                <th>FORM</th>
                                                <th>FIELD</th>
                                                <th>ENCODING MONTH</th>
                                                <th>SUBMITTED DATE</th>
                                                <th>APPROVAL DATE</th>
                                                <th>APPROVAL STATUS</th>
                                                <th>REMARKS</th>
                                                <th>OPTION</th>
                                            </tr>
                                        </thead>
                                        <tbody id="rlist_tbody" class="rlist_tbody">
                                        </tbody>
                                    </table>
                                </div>

                            </div>

                        </div>

                    </div>
                 </div>
            </div>
        </div>
    </div>
</div>




</body>
<?php $this->load->view('templates/footer.php'); ?> 
<?php $this->load->view('templates/admin_footer.php'); ?> 

<script type="text/javascript">
    $( window ).ready(function() {
        setTimeout(function () {


        $( "ul.droptrue" ).sortable({
          connectWith: "ul"
        });
     
        $( "ul.dropfalse" ).sortable({
          connectWith: "ul",
          dropOnEmpty: false
        });
     
        $( "#sortable1, #sortable2, #sortable3" ).disableSelection();


            $.wms.modal.attachModalEvent();
            $('.filter-modal select').css('width', '100%')
            $(".select2").select2()


            $.wms.widget.attachWidgetEvent();

            $.wms.dashboard.attachPageEvent();
            // $.wms.dashboard.attachCaseloadListEvent();
            $.wms.reports.form_review();
            
        }, 200);
   });
</script>