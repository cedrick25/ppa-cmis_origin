/*   
 * This the Dashboard JS of WMS 
 *  Portal web services.
 */

$ = (typeof $ !== 'undefined') ? $ : {};
$.wms.reports = (typeof $.wms.reports !== 'undefined') ? $.wms.reports : {};

$.wms.reports = (function() {


    var __attachF21PCS = function() {
        var payload = {
            "Y_M" : $.wms.urlParam('date'),
            "field_office" : $.wms.urlParam('field')
        }
        $.wms.executeExternalPost('/ppa-cmis-api_origin/wsv1/Cmis/F21SUMMARY',JSON.stringify(payload)).done(function (result) {
            if(result.status != undefined && result.status == "SUCCESS"){
                console.log(result);
                payload = result.payload
                $(".totalCarryOverInvestigation").html(payload.totalCarryOverInvestigation.count)
                $(".totalRcvTotalInvestigation").html(payload.totalRcvTotalInvestigation.count)
                $(".totalRcvPrisonInvestigation").html(payload.totalRcvPrisonInvestigation.count)
                $(".totalCarryOverSupvIV").html(payload.totalCarryOverSupvIV.count)
                $(".totalCarryOverSupvParolIV").html(payload.totalCarryOverSupvParolIV.count)
                $(".totalCarryOverSupvPardonIV").html(payload.totalCarryOverSupvPardonIV.count)
                $(".totalRcvJailInvestigation").html(payload.totalRcvJailInvestigation.count)
                $(".totalRcvPenalInvestigation").html(payload.totalRcvPenalInvestigation.count)
                $(".totalCasesHandled").html(payload.totalCasesHandled.count)
                $(".totalRefActed").html(payload.totalRefActed.count)
                $(".totalReportSubmitted").html(payload.totalReportSubmitted.count)
                $(".totalRefParoleActed").html(payload.totalRefParoleActed.count)
                $(".totalRefParoleGrantActed").html(payload.totalRefParoleGrantActed.count)
                $(".totalRefParoleDeniedActed").html(payload.totalRefParoleDeniedActed.count)
                $(".totalRefCommActed").html(payload.totalRefCommActed.count)
                $(".totalRefCommGrantActed").html(payload.totalRefCommGrantActed.count)
                $(".totalRefCommDeniedActed").html(payload.totalRefCommDeniedActed.count)
                $(".totalRefCondActed").html(payload.totalRefCondActed.count)
                $(".totalRefCondGrantActed").html(payload.totalRefCondGrantActed.count)
                $(".totalRefCondDeniedActed").html(payload.totalRefCondDeniedActed.count)
                $(".totalRefAbsActed").html(payload.totalRefAbsActed.count)
                $(".totalRefAbsGrantActed").html(payload.totalRefAbsGrantActed.count)
                $(".totalRefAbsDeniedActed").html(payload.totalRefAbsDeniedActed.count)
                $(".totalRefOthers").html(payload.totalRefOthers.count)
                $(".totalTransferredSubmitted").html(payload.totalTransferredSubmitted.count)
                $(".totalActivePreParole").html(payload.totalActivePreParole.count)
                $(".totalCarryOverPendingResolution").html(payload.totalCarryOverPendingResolution.count)
                $(".totalCasestobeActed").html(payload.totalCasestobeActed.count)
                $(".totalCasesResolvedGrantedParole").html(payload.totalCasesResolvedGrantedParole.count)
                $(".totalCasesResolvedGrantedComm").html(payload.totalCasesResolvedGrantedComm.count)
                $(".totalCasesResolvedGrantedCond").html(payload.totalCasesResolvedGrantedCond.count)
                $(".totalCasesResolvedGrantedAbs").html(payload.totalCasesResolvedGrantedAbs.count)
                $(".totalCasesResolvedGranted").html(payload.totalCasesResolvedGranted.count)
                $(".totalCasesResolvedDenied").html(payload.totalCasesResolvedDenied.count)
                $(".totalCasesResolvedDeniedParole").html(payload.totalCasesResolvedDeniedParole.count)
                $(".totalCasesResolvedDeniedComm").html(payload.totalCasesResolvedDeniedComm.count)
                $(".totalCasesResolvedDeniedCond").html(payload.totalCasesResolvedDeniedCond.count)
                $(".totalCasesResolvedDeniedAbs").html(payload.totalCasesResolvedDeniedAbs.count)
                $(".totalCasesResolvedCancelled").html(payload.totalCasesResolvedCancelled.count)
                $(".totalCasesResolvedCancelledParole").html(payload.totalCasesResolvedCancelledParole.count)
                $(".totalCasesResolvedCancelledComm").html(payload.totalCasesResolvedCancelledComm.count)
                $(".totalCasesResolvedCancelledCond").html(payload.totalCasesResolvedCancelledCond.count)
                $(".totalCasesResolvedCancelledAbs").html(payload.totalCasesResolvedCancelledAbs.count)
                $(".totalCasesResolvedDied").html(payload.totalCasesResolvedDied.count)
                $(".totalCasesResolvedOther").html(payload.totalCasesResolvedOther.count)
                $(".totalCasesResolvedCount").html(payload.totalCasesResolvedCount.count)
                $(".totalCasesResolvedPSOther").html(payload.totalCasesResolvedPSOther.count)
                $(".totalCasesPendingResolution").html(payload.totalCasesPendingResolution.count)
                $(".totalCarryOverCI").html(payload.totalCarryOverCI.count)
                $(".totalRcvCI").html(payload.totalRcvCI.count)
                $(".totalCountCI").html(payload.totalCountCI.count)
                $(".totalCmpltdCI").html(payload.totalCmpltdCI.count)
                $(".totalCountActiveCI").html(payload.totalCountActiveCI.count)
                $(".totalCarryOverSupv").html(payload.totalCarryOverSupv.count)
                $(".totalCarryOverSupvParol").html(payload.totalCarryOverSupvParol.count)
                $(".totalCarryOverSupvPardon").html(payload.totalCarryOverSupvPardon.count)
                $(".totalRefRcvSupv").html(payload.totalRefRcvSupv.count)
                $(".totalRefRcvSupvParol").html(payload.totalRefRcvSupvParol.count)
                $(".totalRefRcvSupvPardon").html(payload.totalRefRcvSupvPardon.count)
                $(".totalSupvCasesHandled").html(payload.totalSupvCasesHandled.count)
                $(".totalSupvCasesHandledParol").html(payload.totalSupvCasesHandledParol.count)
                $(".totalSupvCasesHandledPardon").html(payload.totalSupvCasesHandledPardon.count)
                $(".totalCasesResolvedFinalParol").html(payload.totalCasesResolvedFinalParol.count)
                $(".totalCasesResolvedFinalPardon").html(payload.totalCasesResolvedFinalPardon.count)
                $(".totalCasesResolvedFinal").html(payload.totalCasesResolvedFinal.count)
                $(".totalCasesResolvedArrestParol").html(payload.totalCasesResolvedArrestParol.count)
                $(".totalCasesResolvedArrestPardon").html(payload.totalCasesResolvedArrestPardon.count)
                $(".totalCasesResolvedArrest").html(payload.totalCasesResolvedArrest.count)
                $(".totalCasesResolvedDeathParol").html(payload.totalCasesResolvedDeathParol.count)
                $(".totalCasesResolvedDeathPardon").html(payload.totalCasesResolvedDeathPardon.count)
                $(".totalCasesResolvedDeath").html(payload.totalCasesResolvedDeath.count)
                $(".totalCasesResolvedRegionalParol").html(payload.totalCasesResolvedRegionalParol.count)
                $(".totalCasesResolvedRegionalPardon").html(payload.totalCasesResolvedRegionalPardon.count)
                $(".totalCasesResolvedRegional").html(payload.totalCasesResolvedRegional.count)
                $(".totalSupervisionCasesDropped").html(payload.totalSupervisionCasesDropped.count)
                $(".SupvActedSummaryTotal").html(payload.SupvActedSummaryTotal.count)
                $(".SupvActedSummaryParol").html(payload.SupvActedSummaryParol.count)
                $(".SupvActedSummaryPardon").html(payload.SupvActedSummaryPardon.count)
                $(".SupvActedInfraTotal").html(payload.SupvActedInfraTotal.count)
                $(".SupvActedInfraParol").html(payload.SupvActedInfraParol.count)
                $(".SupvActedInfraPardon").html(payload.SupvActedInfraPardon.count)
                $(".SupvActedDeathTotal").html(payload.SupvActedDeathTotal.count)
                $(".SupvActedDeathParol").html(payload.SupvActedDeathParol.count)
                $(".SupvActedDeathPardon").html(payload.SupvActedDeathPardon.count)
                $(".totalReportSubmittedtoBoard").html(payload.totalReportSubmittedtoBoard.count)
                $(".totalReportSubmittedRegional").html(payload.totalReportSubmittedRegional.count)
                $(".totalReportSubmittedRegionalParol").html(payload.totalReportSubmittedRegionalParol.count)
                $(".totalReportSubmittedRegionalPardon").html(payload.totalReportSubmittedRegionalPardon.count)
                $(".totalSupervisionCasesActed").html(payload.totalSupervisionCasesActed.count)
                $(".totalActiveSupervisionCasesParole").html(payload.totalActiveSupervisionCasesParole.count)
                $(".totalActiveSupervisionCasesPardon").html(payload.totalActiveSupervisionCasesPardon.count)
                $(".totalActiveSupervisionCases").html(payload.totalActiveSupervisionCases.count)
                $(".totalCarryOverPendingParol").html(payload.totalCarryOverPendingParol.count)
                $(".totalCarryOverPendingPardon").html(payload.totalCarryOverPendingPardon.count)
                $(".totalCarryOverPending").html(payload.totalCarryOverPending.count)
                $(".totalCasesToActedByBoardParol").html(payload.totalCasesToActedByBoardParol.count)
                $(".totalCasesToActedByBoardPardon").html(payload.totalCasesToActedByBoardPardon.count)
                $(".totalCasesToActedByBoard").html(payload.totalCasesToActedByBoard.count)
                $(".totalCasesResolvedBoard").html(payload.totalCasesResolvedBoard.count)
                $(".totalCasesPendingResolutionBoardParol").html(payload.totalCasesPendingResolutionBoardParol.count)
                $(".totalCasesPendingResolutionBoardPardon").html(payload.totalCasesPendingResolutionBoardPardon.count)
                $(".totalCasesPendingResolutionBoard").html(payload.totalCasesPendingResolutionBoard.count)
                $(".totalCarryOverPendingRegionalParol").html(payload.totalCarryOverPendingRegionalParol.count)
                $(".totalCarryOverPendingRegionalPardon").html(payload.totalCarryOverPendingRegionalPardon.count)
                $(".totalCarryOverPendingRegional").html(payload.totalCarryOverPendingRegional.count)
                $(".totalCasesToActedByRegionalPardon").html(payload.totalCasesToActedByRegionalPardon.count)
                $(".totalCasesToActedByRegionalParol").html(payload.totalCasesToActedByRegionalParol.count)
                $(".totalCasesToActedByRegional").html(payload.totalCasesToActedByRegional.count)
                
                $(".totalCarryOverSupvParol").html(payload.totalCarryOverSupvParol.count)
                $(".totalCarryOverSupvPardon").html(payload.totalCarryOverSupvPardon.count)
                $(".totalCarryOverSupv").html(payload.totalCarryOverSupv.count)
                $(".totalRcvSupvParol").html(payload.totalRcvSupvParol.count)
                $(".totalRcvSupvPardon").html(payload.totalRcvSupvPardon.count)
                $(".totalRcvSupv").html(payload.totalRcvSupv.count)
                $(".totalCourtesySupvParol").html(payload.totalCourtesySupvParol.count)
                $(".totalCourtesySupvPardon").html(payload.totalCourtesySupvPardon.count)
                $(".totalCourtesySupvTotal").html(payload.totalCourtesySupvTotal.count)
                $(".totalTermSupvParol").html(payload.totalTermSupvParol.count)
                $(".totalTermSupvPardon").html(payload.totalTermSupvPardon.count)
                $(".totalTermSupv").html(payload.totalTermSupv.count)
                $(".totalActCourtesySupvParol").html(payload.totalActCourtesySupvParol.count)
                $(".totalActCourtesySupvPardon").html(payload.totalActCourtesySupvPardon.count)
                $(".totalActCourtesySupv").html(payload.totalActCourtesySupv.count)


                $(".SupvActedOtherParol").html(payload.SupvActedOtherParol.count)
                $(".SupvActedOtherPardon").html(payload.SupvActedOtherPardon.count)
                $(".SupvActedOtherTotal").html(payload.SupvActedOtherTotal.count)

                $(".totalCasesResolvedPSOtherParolCount").html(payload.totalCasesResolvedPSOtherParolData.length)
                $(".totalCasesResolvedPSOtherPardonCount").html(payload.totalCasesResolvedPSOtherPardonData.length)


                totalCasesActedUponParol = parseInt(payload.totalCarryOverPendingRegionalParol.count) + parseInt(payload.totalReportSubmittedRegionalParol.count)
                totalCasesActedUponPardon = parseInt(payload.totalCarryOverPendingRegionalPardon.count) + parseInt(payload.totalReportSubmittedRegionalPardon.count)
                totalCasesActedUpon = totalCasesActedUponParol + totalCasesActedUponPardon
                $(".totalCasesActedUponParol").html(totalCasesActedUponParol)
                $(".totalCasesActedUponPardon").html(totalCasesActedUponPardon)
                $(".totalCasesActedUpon").html(totalCasesActedUpon)

                totalCasesPendingResolutionRegionalParol = parseInt(totalCasesActedUponParol) - parseInt(payload.totalCasesResolvedRegionalParol.count)
                totalCasesPendingResolutionRegionalPardon = parseInt(totalCasesActedUponPardon) - parseInt(payload.totalCasesResolvedRegionalPardon.count)
                totalCasesPendingResolutionRegional = totalCasesPendingResolutionRegionalParol + totalCasesPendingResolutionRegionalPardon
                $(".totalCasesPendingResolutionRegionalParol").html(totalCasesPendingResolutionRegionalParol)
                $(".totalCasesPendingResolutionRegionalPardon").html(totalCasesPendingResolutionRegionalPardon)
                $(".totalCasesPendingResolutionRegional").html(totalCasesPendingResolutionRegional)


                
                for(i=0;i<payload.SupvActedOtherParolData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".iv_e_d_1").append(
                         '<div class="row">'+
                            '<div class="col-lg-9 col-md-9 col-sm-9 col-print-9">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              (i+1)+". " + payload.SupvActedOtherParolData[i].submitted_report +
                            '</div>' +
                            '<div class="col-lg-3 col-md-3 col-sm-3 col-print-3">' +
                            '</div>' +
                          '</div>'
                        )

                }
                for(i=0;i<payload.SupvActedOtherPardonData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".iv_e_d_2").append(
                         '<div class="row">'+
                            '<div class="col-lg-9 col-md-9 col-sm-9 col-print-9">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              (i+1)+". " + payload.SupvActedOtherPardonData[i].submitted_report +
                            '</div>' +
                            '<div class="col-lg-3 col-md-3 col-sm-3 col-print-3">' +
                            '</div>' +
                          '</div>'
                        )

                }


                for(i=0;i<payload.totalCasesResolvedPSOtherParolData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".v_d_4_1").append(
                         '<div class="row">'+
                            '<div class="col-lg-9 col-md-9 col-sm-9 col-print-9">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              (i+1)+". " + payload.totalCasesResolvedPSOtherParolData[i].submitted_report +
                            '</div>' +
                            '<div class="col-lg-3 col-md-3 col-sm-3 col-print-3">' +
                            '</div>' +
                          '</div>'
                        )

                }

                for(i=0;i<payload.totalCasesResolvedPSOtherPardonData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".v_d_4_2").append(
                         '<div class="row">'+
                            '<div class="col-lg-9 col-md-9 col-sm-9 col-print-9">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              (i+1)+". " + payload.totalCasesResolvedPSOtherPardonData[i].submitted_report +
                            '</div>' +
                            '<div class="col-lg-3 col-md-3 col-sm-3 col-print-3">' +
                            '</div>' +
                          '</div>'
                        )

                }

            }
        });
    }

    var __attachF5PCS = function() {
        var payload = {
            "Y_M" : $.wms.urlParam('date'),
            "field_office" : $.wms.urlParam('field')
        }
        $.wms.executeExternalPost('/ppa-cmis-api_origin/wsv1/Cmis/F5SUMMARY',JSON.stringify(payload)).done(function (result) {
            if(result.status != undefined && result.status == "SUCCESS"){
                console.log(result);
                payload = result.payload
                $(".carryOverInvestigationJICL").html(payload.carryOverInvestigationJICL)
                $(".carryOverInvestigationAdult").html(payload.carryOverInvestigationAdult)
                $(".carryOverInvestigationTotal").html(payload.carryOverInvestigationTotal)

                $(".rcvInvestigationAdult").html(payload.rcvInvestigationAdult);
                $(".rcvInvestigationJICL").html(payload.rcvInvestigationJICL);
                $(".rcvInvestigationTotal").html(payload.rcvInvestigationTotal);
                
                $(".CaseHandledAdult").html(payload.CaseHandledAdult);
                $(".CaseHandledJICL").html(payload.CaseHandledJICL);
                $(".CaseHandledTotal").html(payload.CaseHandledTotal);

                $(".rcvInvestigationJICLCivilNew").html(payload.rcvInvestigationJICLCivilNew.count);
                $(".rcvInvestigationAdultCivilNew").html(payload.rcvInvestigationAdultCivilNew.count);
                $(".rcvInvestigationTotalCivilNew").html(payload.rcvInvestigationTotalCivilNew.count);

                $(".rcvInvestigationJICLMilNew").html(payload.rcvInvestigationJICLMilNew.count);
                $(".rcvInvestigationAdultMilNew").html(payload.rcvInvestigationAdultMilNew.count);
                $(".rcvInvestigationTotalMilNew").html(payload.rcvInvestigationTotalMilNew.count);

                $(".rcvInvestigationAdultRPI").html(payload.rcvInvestigationAdultRPI.count);
                $(".rcvInvestigationJICLRPI").html(payload.rcvInvestigationJICLRPI.count);
                $(".rcvInvestigationTotalRPI").html(payload.rcvInvestigationTotalRPI.count);


                $(".actedInvestigationJICL").html(payload.actedInvestigationJICL);
                $(".actedInvestigationAdult").html(payload.actedInvestigationAdult);
                $(".actedInvestigationTotal").html(payload.actedInvestigationTotal);
                

                $(".actedInvestigationJICLGrant").html(payload.actedInvestigationJICLGrant);
                $(".actedInvestigationAdultGrant").html(payload.actedInvestigationAdultGrant);
                $(".actedInvestigationTotalGrant").html(payload.actedInvestigationTotalGrant);

                $(".actedInvestigationJICLDenial").html(payload.actedInvestigationJICLDenial);
                $(".actedInvestigationAdultDenial").html(payload.actedInvestigationAdultDenial);
                $(".actedInvestigationTotalDenial").html(payload.actedInvestigationTotalDenial);


                $(".actedInvestigationTotalJICL").html(payload.actedInvestigationTotalJICL);
                $(".actedInvestigationTotalADULT").html(payload.actedInvestigationTotalADULT);
                $(".actedInvestigationTotalTOTAL").html(payload.actedInvestigationTotalTOTAL);


                $(".actedInvestigationTotalReportJICL").html(payload.actedInvestigationTotalReportJICL);
                $(".actedInvestigationTotalReportADULT").html(payload.actedInvestigationTotalReportADULT);
                $(".actedInvestigationTotalReportTOTAL").html(payload.actedInvestigationTotalReportTOTAL);


                $(".actedInvestigationJICLManifest").html(payload.actedInvestigationJICLManifest);
                $(".actedInvestigationAdultManifest").html(payload.actedInvestigationAdultManifest);
                $(".actedInvestigationTotalManifest").html(payload.actedInvestigationTotalManifest);

                $(".actedInvestigationJICLTransfer").html(payload.actedInvestigationJICLTransfer);
                $(".actedInvestigationAdultTransfer").html(payload.actedInvestigationAdultTransfer);
                $(".actedInvestigationTotalTransfer").html(payload.actedInvestigationTotalTransfer); 


                $(".actedInvestigationTotalJICLSubmitted").html(payload.actedInvestigationTotalJICLSubmitted);
                $(".actedInvestigationTotalADULTSubmitted").html(payload.actedInvestigationTotalADULTSubmitted);
                $(".actedInvestigationTotalTOTALSubmitted").html(payload.actedInvestigationTotalTOTALSubmitted);


                $(".notactedInvestigationJICLTotal").html(payload.notactedInvestigationJICLTotal);
                $(".notactedInvestigationAdultTotal").html(payload.notactedInvestigationAdultTotal);
                $(".notactedInvestigationTotal").html(payload.notactedInvestigationTotal);

                $(".notactedJICLInvestigationRecalled").html(payload.notactedJICLInvestigationRecalled);
                $(".notactedAdultInvestigationRecalled").html(payload.notactedAdultInvestigationRecalled);
                $(".notactedTotalInvestigationRecalled").html(payload.notactedTotalInvestigationRecalled);

                $(".notactedJICLInvestigationWarrant").html(payload.notactedJICLInvestigationWarrant);
                $(".notactedAdultInvestigationWarrant").html(payload.notactedAdultInvestigationWarrant);
                $(".notactedTotalInvestigationWarrant").html(payload.notactedTotalInvestigationWarrant);


                $(".total_JICL").html(payload.total_JICL);
                $(".total_adult").html(payload.total_adult);
                $(".total_adult_JICL").html(payload.total_adult_JICL);

                $(".ii_e_1_JICL").html(payload.ii_e_1_JICL);
                $(".ii_e_1_adult").html(payload.ii_e_1_adult);
                $(".ii_e_1_total").html(payload.ii_e_1_total);

                $(".ii_e_2_JICL").html(payload.ii_e_2_JICL);
                $(".ii_e_2_adult").html(payload.ii_e_2_adult);
                $(".ii_e_2_total").html(payload.ii_e_2_total);
                
                
                $(".activeInvestigationTotalJICL").html(payload.activeInvestigationTotalJICL);
                $(".activeInvestigationTotalADULT").html(payload.activeInvestigationTotalADULT);
                $(".activeInvestigationTotalTOTAL").html(payload.activeInvestigationTotalTOTAL);

                $(".carryOverDispositionTotalJICL").html(payload.carryOverDispositionTotalJICL.count);
                $(".carryOverDispositionTotalAdult").html(payload.carryOverDispositionTotalAdult.count);
                $(".carryOverDispositionTotalTotal").html(payload.carryOverDispositionTotalTotal.count);
               

                /*$(".submittedDispositionTotalJICL").html(payload.submittedDispositionTotalJICL.count);
                $(".submittedDispositionTotalAdult").html(payload.submittedDispositionTotalAdult.count);
                $(".submittedDispositionTotalTotal").html(payload.submittedDispositionTotalTotal.count);
                */
                $(".tobeactedDispositionTotalJICL").html(payload.tobeactedDispositionTotalJICL.count);
                $(".tobeactedDispositionTotalAdult").html(payload.tobeactedDispositionTotalAdult.count);
                $(".tobeactedDispositionTotalTotal").html(payload.tobeactedDispositionTotalTotal.count);

                $(".casedDispositionTotalJICL").html(payload.casedDispositionTotalJICL.count);
                $(".casedDispositionTotalAdult").html(payload.casedDispositionTotalAdult.count);
                $(".casedDispositionTotalTotal").html(payload.casedDispositionTotalTotal.count);


                $(".casedDispositionGrantJICL").html(payload.casedDispositionGrantJICL.count);
                $(".casedDispositionGrantAdult").html(payload.casedDispositionGrantAdult.count);
                $(".casedDispositionGrantTotal").html(payload.casedDispositionGrantTotal.count);

                $(".casedDispositionDeniedJICL").html(payload.casedDispositionDeniedJICL.count);
                $(".casedDispositionDeniedAdult").html(payload.casedDispositionDeniedAdult.count);
                $(".casedDispositionDeniedTotal").html(payload.casedDispositionDeniedTotal.count);

                //console.log(payload.casedDispositionDeniedData.length);
                for(i=0;i<payload.casedDispositionDeniedData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".denialReasons").append(
                         '<div class="row">'+
                            '<div class="col-lg-7 col-md-7 col-sm-7 col-print-7">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              numberToLetters(i)+". " + payload.casedDispositionDeniedData[i].reason_denial +
                            '</div>' +
                            '<div class="col-lg-5 col-md-5 col-sm-5 col-print-5">' +
                            '</div>' +
                          '</div>'
                        )

                }

                //console.log(payload.casedDispositionDeniedData.length);
                for(i=0;i<payload.casedDispositionDismissedData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".dismissedReasons").append(
                         '<div class="row">'+
                            '<div class="col-lg-7 col-md-7 col-sm-7 col-print-7">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              numberToLetters(i)+". " + payload.casedDispositionDismissedData[i].reason_denial +
                            '</div>' +
                            '<div class="col-lg-5 col-md-5 col-sm-5 col-print-5">' +
                            '</div>' +
                          '</div>'
                        )

                }


                for(i=0;i<payload.casedDispositionOtherData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".kindOthers").append(
                         '<div class="row">'+
                            '<div class="col-lg-7 col-md-7 col-sm-7 col-print-7">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              numberToLetters(i)+". " + payload.casedDispositionOtherData[i].other_types +
                            '</div>' +
                            '<div class="col-lg-5 col-md-5 col-sm-5 col-print-5">' +
                            '</div>' +
                          '</div>'
                        )

                }


                for(i=0;i<payload.totalDrpSupvOtherRevocData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".revocreasons").append(
                         '<div class="row">'+
                            '<div class="col-lg-7 col-md-7 col-sm-7 col-print-7">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              numberToLetters(i)+". " + payload.totalDrpSupvOtherRevocData[i].reason_other +
                            '</div>' +
                            '<div class="col-lg-5 col-md-5 col-sm-5 col-print-5">' +
                            '</div>' +
                          '</div>'
                        )

                }


                //revocreasons_IVD2D
                for(i=0;i<payload.totalSubSupvOtherRevocData.length;i++){
                    //console.log(numberToLetters(i));
                    $(".revocreasons_IVD2D").append(
                         '<div class="row">'+
                            '<div class="col-lg-7 col-md-7 col-sm-7 col-print-7">' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              '&nbsp;&nbsp;&nbsp;' +
                              numberToLetters(i)+". " + payload.totalSubSupvOtherRevocData[i].reason_other +
                            '</div>' +
                            '<div class="col-lg-5 col-md-5 col-sm-5 col-print-5">' +
                            '</div>' +
                          '</div>'
                        )

                }


                $(".casedDispositionDiedJICL").html(payload.casedDispositionDiedJICL.count);
                $(".casedDispositionDiedAdult").html(payload.casedDispositionDiedAdult.count);
                $(".casedDispositionDiedTotal").html(payload.casedDispositionDiedTotal.count);

                $(".casedDispositionWithJICL").html(payload.casedDispositionWithJICL.count);
                $(".casedDispositionWithAdult").html(payload.casedDispositionWithAdult.count);
                $(".casedDispositionWithTotal").html(payload.casedDispositionWithTotal.count);

               $(".totalRcvSupvJICLLocal").html(payload.totalRcvSupvJICLLocal.count);
                $(".totalRcvSupvAdultLocal").html(payload.totalRcvSupvAdultLocal.count);
                $(".totalRcvSupvLocal").html(payload.totalRcvSupvLocal.count);

                
               $(".totalRcvSupvJICLDirect").html(payload.totalRcvSupvJICLDirect.count);
                $(".totalRcvSupvAdultDirect").html(payload.totalRcvSupvAdultDirect.count);
                $(".totalRcvSupvDirect").html(payload.totalRcvSupvDirect.count);

                $(".totalRcvSupvJICLTransfer").html(payload.totalRcvSupvJICLTransfer.count);
                $(".totalRcvSupvAdultTransfer").html(payload.totalRcvSupvAdultTransfer.count);
                $(".totalRcvSupvTransfer").html(payload.totalRcvSupvTransfer.count);
                
                $(".totalRcvSupvJICLMilitar").html(payload.totalRcvSupvJICLMilitar.count);
                $(".totalRcvSupvAdultMilitar").html(payload.totalRcvSupvAdultMilitar.count);
                $(".totalRcvSupvMilitar").html(payload.totalRcvSupvMilitar.count);
                

                $(".carryOverDispTransSupvJICL").html(payload.carryOverDispTransSupvJICL.count);
                $(".carryOverDispTransSupvAdult").html(payload.carryOverDispTransSupvAdult.count);
                $(".carryOverDispTransSupvTotal").html(payload.carryOverDispTransSupvTotal.count);


                $(".totalRcvSupvJICLRecon").html(payload.totalRcvSupvJICLRecon.count);
                $(".totalRcvSupvAdultRecon").html(payload.totalRcvSupvAdultRecon.count);
                $(".totalRcvSupvRecon").html(payload.totalRcvSupvRecon.count);

                $(".casedDispositionReinvJICL").html(payload.casedDispositionReinvJICL.count);
                $(".casedDispositionReinvAdult").html(payload.casedDispositionReinvAdult.count);
                $(".casedDispositionReinvTotal").html(payload.casedDispositionReinvTotal.count);

                /*New 2021-01-16*/
                $(".casedDispositionOtherJICL").html(payload.casedDispositionOtherJICL.count);
                $(".casedDispositionOtherAdult").html(payload.casedDispositionOtherAdult.count);
                $(".casedDispositionOtherTotal").html(payload.casedDispositionOtherTotal.count);
                /*New 2021-01-16*/


                $(".casePendingDispositionJICLTotal").html(payload.casePendingDispositionJICLTotal.count);
                $(".casePendingDispositionAdultTotal").html(payload.casePendingDispositionAdultTotal.count);
                $(".casePendingDispositionTotalTotal").html(payload.casePendingDispositionTotalTotal.count);

                $(".totalCarryOverCPIJICL").html(payload.totalCarryOverCPIJICL.count);
                $(".totalCarryOverCPIAdult").html(payload.totalCarryOverCPIAdult.count);
                $(".totalCarryOverCPITotal").html(payload.totalCarryOverCPITotal.count);


                $(".totalRcvCPIJICL").html(payload.totalRcvCPIJICL.count);
                $(".totalRcvCPIAdult").html(payload.totalRcvCPIAdult.count);
                $(".totalRcvCPITotal").html(payload.totalRcvCPITotal.count);


                $(".totalHandledCPIJICL").html(payload.totalHandledCPIJICL.count);
                $(".totalHandledCPIAdult").html(payload.totalHandledCPIAdult.count);
                $(".totalHandledCPITotal").html(payload.totalHandledCPITotal.count);


                $(".totalCmpltdCPIJICL").html(payload.totalCmpltdCPIJICL.count);
                $(".totalCmpltdCPIAdult").html(payload.totalCmpltdCPIAdult.count);
                $(".totalCmpltdCPITotal").html(payload.totalCmpltdCPITotal.count);


                $(".totalActiveCPIJICL").html(payload.totalActiveCPIJICL.count);
                $(".totalActiveCPIAdult").html(payload.totalActiveCPIAdult.count);
                $(".totalActiveCPITotal").html(payload.totalActiveCPITotal.count);

                $(".totalCarryOverSupvJICL").html(payload.totalCarryOverSupvJICL.count);
                $(".totalCarryOverSupvAdult").html(payload.totalCarryOverSupvAdult.count);
                $(".totalCarryOverSupvTotal").html(payload.totalCarryOverSupvTotal.count);

                $(".totalRcvSupvJICL").html(payload.totalRcvSupvJICL.count);
                $(".totalRcvSupvAdult").html(payload.totalRcvSupvAdult.count);
                $(".totalRcvSupvTotal").html(payload.totalRcvSupvTotal.count);

                $(".totalHandledPSJICL").html(payload.totalHandledPSJICL.count);
                $(".totalHandledPSAdult").html(payload.totalHandledPSAdult.count);
                $(".totalHandledPSTotal").html(payload.totalHandledPSTotal.count);

                /*$(".totalDrpSupvJICL").html(payload.totalDrpSupvJICL.count);
                $(".totalDrpSupvAdult").html(payload.totalDrpSupvAdult.count);
                $(".totalDrpSupvTotal").html(payload.totalDrpSupvTotal.count);*/
                
                totalDrpSupvJICL = parseInt(payload.totalDrpSupvTermJICL.count) + parseInt(payload.totalDrpSupvRevocJICL.count) + parseInt(payload.totalDrpSupvTransferJICL.count) + parseInt(payload.totalDrpSupvOthersJICL.count)
                totalDrpSupvAdult= parseInt(payload.totalDrpSupvTermAdult.count) + parseInt(payload.totalDrpSupvRevocAdult.count) + parseInt(payload.totalDrpSupvTransferAdult.count) + parseInt(payload.totalDrpSupvOthersAdult.count)
                totalDrpSupvTotal =  totalDrpSupvAdult + totalDrpSupvJICL
                $(".totalDrpSupvJICL").html(totalDrpSupvJICL);
                $(".totalDrpSupvAdult").html(totalDrpSupvAdult);
                $(".totalDrpSupvTotal").html(totalDrpSupvTotal);


                VtotalDrpSupvJICL = parseInt(totalDrpSupvJICL) + parseInt(payload.totalDrpSupvExtRevocJICL.count)
                VtotalDrpSupvAdult= parseInt(totalDrpSupvAdult) + parseInt(payload.totalDrpSupvExtRevocAdult.count) 
                VtotalDrpSupvTotal =  VtotalDrpSupvAdult + VtotalDrpSupvJICL
                $(".VtotalDrpSupvJICL").html(VtotalDrpSupvJICL);
                $(".VtotalDrpSupvAdult").html(VtotalDrpSupvAdult);
                $(".VtotalDrpSupvTotal").html(VtotalDrpSupvTotal);

                $(".totalDrpSupvTermJICL").html(payload.totalDrpSupvTermJICL.count);
                $(".totalDrpSupvTermAdult").html(payload.totalDrpSupvTermAdult.count);
                $(".totalDrpSupvTermTotal").html(payload.totalDrpSupvTermTotal.count);


                $(".totalDrpSupvFullTermJICL").html(payload.totalDrpSupvFullTermJICL.count);
                $(".totalDrpSupvFullTermAdult").html(payload.totalDrpSupvFullTermAdult.count);
                $(".totalDrpSupvFullTermTotal").html(payload.totalDrpSupvFullTermTotal.count);

                $(".totalDrpSupvEarlyTermJICL").html(payload.totalDrpSupvEarlyTermJICL.count);
                $(".totalDrpSupvEarlyTermAdult").html(payload.totalDrpSupvEarlyTermAdult.count);
                $(".totalDrpSupvEarlyTermTotal").html(payload.totalDrpSupvEarlyTermTotal.count);

                $(".totalDrpSupvDiedTermJICL").html(payload.totalDrpSupvDiedTermJICL.count);
                $(".totalDrpSupvDiedTermAdult").html(payload.totalDrpSupvDiedTermAdult.count);
                $(".totalDrpSupvDiedTermTotal").html(payload.totalDrpSupvDiedTermTotal.count);

                $(".totalDrpSupvRevocJICL").html(payload.totalDrpSupvRevocJICL.count);
                $(".totalDrpSupvRevocAdult").html(payload.totalDrpSupvRevocAdult.count);
                $(".totalDrpSupvRevocTotal").html(payload.totalDrpSupvRevocTotal.count);

                $(".totalDrpSupvAbsRevocJICL").html(payload.totalDrpSupvAbsRevocJICL.count);
                $(".totalDrpSupvAbsRevocAdult").html(payload.totalDrpSupvAbsRevocAdult.count);
                $(".totalDrpSupvAbsRevocTotal").html(payload.totalDrpSupvAbsRevocTotal.count);


                $(".totalDrpSupvCommRevocJICL").html(payload.totalDrpSupvCommRevocJICL.count);
                $(".totalDrpSupvCommRevocAdult").html(payload.totalDrpSupvCommRevocAdult.count);
                $(".totalDrpSupvCommRevocTotal").html(payload.totalDrpSupvCommRevocTotal.count);

                $(".totalDrpSupvViolRevocJICL").html(payload.totalDrpSupvViolRevocJICL.count);
                $(".totalDrpSupvViolRevocAdult").html(payload.totalDrpSupvViolRevocAdult.count);
                $(".totalDrpSupvViolRevocTotal").html(payload.totalDrpSupvViolRevocTotal.count);


                $(".totalDrpSupvOtherRevocJICL").html(payload.totalDrpSupvOtherRevocJICL.count);
                $(".totalDrpSupvOtherRevocAdult").html(payload.totalDrpSupvOtherRevocAdult.count);
                $(".totalDrpSupvOtherRevocTotal").html(payload.totalDrpSupvOtherRevocTotal.count);

                $(".totalDrpSupvExtRevocJICL").html(payload.totalDrpSupvExtRevocJICL.count);
                $(".totalDrpSupvExtRevocAdult").html(payload.totalDrpSupvExtRevocAdult.count);
                $(".totalDrpSupvExtRevocTotal").html(payload.totalDrpSupvExtRevocTotal.count);

                $(".totalDrpSupvTransferJICL").html(payload.totalDrpSupvTransferJICL.count);
                $(".totalDrpSupvTransferAdult").html(payload.totalDrpSupvTransferAdult.count);
                $(".totalDrpSupvTransferTotal").html(payload.totalDrpSupvTransferTotal.count);

                $(".totalDrpSupvOthersJICL").html(payload.totalDrpSupvOthersJICL.count);
                $(".totalDrpSupvOthersAdult").html(payload.totalDrpSupvOthersAdult.count);
                $(".totalDrpSupvOthersTotal").html(payload.totalDrpSupvOthersTotal.count);

                /*$(".totalActivePSJICL").html(payload.totalActivePSJICL.count);
                $(".totalActivePSAdult").html(payload.totalActivePSAdult.count);
                $(".totalActivePSTotal").html(payload.totalActivePSTotal.count);*/
                totalActivePSJICL = parseInt(payload.totalHandledPSJICL.count) - parseInt(totalDrpSupvJICL)
                totalActivePSAdult  = parseInt(payload.totalHandledPSAdult.count) - parseInt(totalDrpSupvAdult)
                totalActivePSTotal = totalActivePSJICL + totalActivePSAdult
                $(".totalActivePSJICL").html(totalActivePSJICL);
                $(".totalActivePSAdult").html(totalActivePSAdult);
                $(".totalActivePSTotal").html(totalActivePSTotal);
                //
                $(".totalSubSupvJICL").html(payload.totalSubSupvJICL.count);
                $(".totalSubSupvAdult").html(payload.totalSubSupvAdult.count);
                $(".totalSubSupvTotal").html(payload.totalSubSupvTotal.count);


                $(".totalSubSupvTermJICL").html(payload.totalSubSupvTermJICL.count);
                $(".totalSubSupvTermAdult").html(payload.totalSubSupvTermAdult.count);
                $(".totalSubSupvTermTotal").html(payload.totalSubSupvTermTotal.count);


                $(".totalSubSupvFullTermJICL").html(payload.totalSubSupvFullTermJICL.count);
                $(".totalSubSupvFullTermAdult").html(payload.totalSubSupvFullTermAdult.count);
                $(".totalSubSupvFullTermTotal").html(payload.totalSubSupvFullTermTotal.count);

                $(".totalSubSupvEarlyTermJICL").html(payload.totalSubSupvEarlyTermJICL.count);
                $(".totalSubSupvEarlyTermAdult").html(payload.totalSubSupvEarlyTermAdult.count);
                $(".totalSubSupvEarlyTermTotal").html(payload.totalSubSupvEarlyTermTotal.count);

                $(".totalSubSupvDiedTermJICL").html(payload.totalSubSupvDiedTermJICL.count);
                $(".totalSubSupvDiedTermAdult").html(payload.totalSubSupvDiedTermAdult.count);
                $(".totalSubSupvDiedTermTotal").html(payload.totalSubSupvDiedTermTotal.count);

                $(".totalSubSupvRevocJICL").html(payload.totalSubSupvRevocJICL.count);
                $(".totalSubSupvRevocAdult").html(payload.totalSubSupvRevocAdult.count);
                $(".totalSubSupvRevocTotal").html(payload.totalSubSupvRevocTotal.count);

                $(".totalSubSupvAbsRevocJICL").html(payload.totalSubSupvAbsRevocJICL.count);
                $(".totalSubSupvAbsRevocAdult").html(payload.totalSubSupvAbsRevocAdult.count);
                $(".totalSubSupvAbsRevocTotal").html(payload.totalSubSupvAbsRevocTotal.count);


                $(".totalSubSupvCommRevocJICL").html(payload.totalSubSupvCommRevocJICL.count);
                $(".totalSubSupvCommRevocAdult").html(payload.totalSubSupvCommRevocAdult.count);
                $(".totalSubSupvCommRevocTotal").html(payload.totalSubSupvCommRevocTotal.count);

                $(".totalSubSupvViolRevocJICL").html(payload.totalSubSupvViolRevocJICL.count);
                $(".totalSubSupvViolRevocAdult").html(payload.totalSubSupvViolRevocAdult.count);
                $(".totalSubSupvViolRevocTotal").html(payload.totalSubSupvViolRevocTotal.count);


                $(".totalSubSupvOtherRevocJICL").html(payload.totalSubSupvOtherRevocJICL.count);
                $(".totalSubSupvOtherRevocAdult").html(payload.totalSubSupvOtherRevocAdult.count);
                $(".totalSubSupvOtherRevocTotal").html(payload.totalSubSupvOtherRevocTotal.count);

                $(".totalSubSupvExtRevocJICL").html(payload.totalSubSupvExtRevocJICL.count);
                $(".totalSubSupvExtRevocAdult").html(payload.totalSubSupvExtRevocAdult.count);
                $(".totalSubSupvExtRevocTotal").html(payload.totalSubSupvExtRevocTotal.count);

                //
                $(".carryOverDispSupvJICL").html(payload.carryOverDispSupvJICL.count);
                $(".carryOverDispSupvAdult").html(payload.carryOverDispSupvAdult.count);
                $(".carryOverDispSupvTotal").html(payload.carryOverDispSupvTotal.count);

                $(".carryOverDispTermSupvJICL").html(payload.carryOverDispTermSupvJICL.count);
                $(".carryOverDispTermSupvAdult").html(payload.carryOverDispTermSupvAdult.count);
                $(".carryOverDispTermSupvTotal").html(payload.carryOverDispTermSupvTotal.count);


                $(".carryOverDispRevocSupvJICL").html(payload.carryOverDispRevocSupvJICL.count);
                $(".carryOverDispRevocSupvAdult").html(payload.carryOverDispRevocSupvAdult.count);
                $(".carryOverDispRevocSupvTotal").html(payload.carryOverDispRevocSupvTotal.count);


                $(".carryOverDispExtSupvJICL").html(payload.carryOverDispExtSupvJICL.count);
                $(".carryOverDispExtSupvAdult").html(payload.carryOverDispExtSupvAdult.count);
                $(".carryOverDispExtSupvTotal").html(payload.carryOverDispExtSupvTotal.count);


                $(".tobeactedPSJICL").html(payload.tobeactedPSJICL.count);
                $(".tobeactedPSAdult").html(payload.tobeactedPSAdult.count);
                $(".tobeactedPSTotal").html(payload.tobeactedPSTotal.count);


                $(".totalPendingDispPSJICL").html(payload.totalPendingDispPSJICL.count);
                $(".totalPendingDispPSAdult").html(payload.totalPendingDispPSAdult.count);
                $(".totalPendingDispPSTotal").html(payload.totalPendingDispPSTotal.count);


                $(".carryOverCPSJICL").html(payload.carryOverCPSJICL.count);
                $(".carryOverCPSAdult").html(payload.carryOverCPSAdult.count);
                $(".carryOverCPSTotal").html(payload.carryOverCPSTotal.count);

                $(".rcvCPSJICL").html(payload.rcvCPSJICL.count);
                $(".rcvCPSAdult").html(payload.rcvCPSAdult.count);
                $(".rcvCPSTotal").html(payload.rcvCPSTotal.count);
                
                $(".totalHandledCPSJICL").html(payload.totalHandledCPSJICL.count);
                $(".totalHandledCPSAdult").html(payload.totalHandledCPSAdult.count);
                $(".totalHandledCPSTotal").html(payload.totalHandledCPSTotal.count);

                $(".actCPSJICL").html(payload.actCPSJICL.count);
                $(".actCPSAdult").html(payload.actCPSAdult.count);
                $(".actCPSTotal").html(payload.actCPSTotal.count);

                $(".totalActiveCPSJICL").html(payload.totalActiveCPSJICL.count);
                $(".totalActiveCPSAdult").html(payload.totalActiveCPSAdult.count);
                $(".totalActiveCPSTotal").html(payload.totalActiveCPSTotal.count);


                $(".totalSubSupvTransRevocJICL").html(payload.totalSubSupvTransRevocJICL.count)
                $(".totalSubSupvTransRevocAdult").html(payload.totalSubSupvTransRevocAdult.count)
                $(".totalSubSupvTransRevocTotal").html(payload.totalSubSupvTransRevocTotal.count)
                
                $(".totalSubSupvOthersJICL").html(payload.totalSubSupvOthersJICL.count)
                $(".totalSubSupvOthersAdult").html(payload.totalSubSupvOthersAdult.count)
                $(".totalSubSupvOthersTotal").html(payload.totalSubSupvOthersTotal.count)
                
            }
        });
    }

    var __form_lock = function(){
        console.log("------------")
        console.log('form lock checker')
        var yearMonth   = $.wms.urlParam('date')
        var officeId    = $.wms.urlParam('officeId')
        var form        = $.wms.urlParam('form')
        var result      = form.split('T');
        var analyst = $.cookie('analyst')
        // console.log(analyst)
        var userRole;
        if (analyst != "false") {
            userRole = true;
            console.log("user role analyst is true")
            const myTimeout2 = setTimeout(timeout2, 1);
            function timeout2(){
                // $.wms.executeExternalPost('http://192.168.100.3:8000/form/isApproved',JSON.stringify(payload)).done(function (result2) {
                $.wms.executeExternalPost(Expansion_api+'form/isApproved',JSON.stringify(payload)).done(function (result2) {
                    console.log(result2)
                    if (result2.response == true) {
                        console.log('true')
                        $(".btn-carryover").removeClass('hide')
                        console.log("button will show because analyst role is true")
                    } else {
                        console.log('false')
                        $(".btn-carryover").addClass('hide')
                    }
                })
            }

        } else {
            userRole = false;
            console.log("user role analyst is false")
            $(".btn-carryover").addClass('hide')
        }
        var carryoverOverride = $.cookie('carryoverOverride')
        if (carryoverOverride != "false") {
            userRole = true;
            console.log("user role override is true")
            const myTimeout2 = setTimeout(timeout2, 1);
            function timeout2(){
                $.wms.executeExternalPost(Expansion_api+'form/isApproved',JSON.stringify(payload)).done(function (result2) {
                // $.wms.executeExternalPost('http://192.168.100.3:8000/form/isApproved',JSON.stringify(payload)).done(function (result2) {
                    console.log(result2)
                    if (result2.response == true) {
                        console.log('true')
                        $(".btn-carryover").removeClass('hide')
                        console.log("button will show because carryoverOverride role is true")
                    } else {
                        console.log('false')
                        $(".btn-carryover").addClass('hide')
                    }
                })
            }

        } else {
            userRole = false;
            console.log("user role override is false")
            $(".btn-carryover").addClass('hide')
        }
        if (officeId === "ALL") {
            setTimeout(OIALL, 100);
            function OIALL(){
                $(".form_lock").addClass('hide')
                $(".btn-carryover").addClass('hide')
            }
        }else {
            var payload = {
              "encodingMonth"   : yearMonth,
              "fieldOfficeId"   : officeId,
              "formTable"       : result[0],
              "analystRole"     : userRole
            }
            function checkPendingRequest() {
                if ($.active > 0) {
                    console.log("waiting...")
                    window.setTimeout(checkPendingRequest, 100);
                }
                else {
                    // $.wms.executeExternalPost('http://192.168.100.3:8000/form/islocked',JSON.stringify(payload)).done(function (result) {
                    $.wms.executeExternalPost(Expansion_api+'form/islocked',JSON.stringify(payload)).done(function (result) {
                        console.log(result)
                        if (result.response == false) {
                            console.log('false lock')
                            $(".form_lock").removeClass('hide')
                            $(".cppoIsApproved").removeClass('hide')
                        } else {
                            console.log('true locked')
                            $(".form_lock").addClass('hide')
                            $(".cppoIsApproved").addClass('hide')
                        }
                        
                    })
                }
            };
            window.setTimeout(checkPendingRequest, 100);
        }
        console.log("------------")
    }

    var __carryRetry = null;

    function __carryOverRunId() {
        var hex = '';
        for (var i = 0; i < 16; i++) {
            hex += Math.floor(Math.random() * 16).toString(16);
        }
        return hex;
    }

    function __carryRead(key) {
        try {
            if (key && window.sessionStorage) {
                return sessionStorage.getItem(key) || '';
            }
        } catch (e) {}
        return '';
    }

    function __carryStore(key, runId) {
        try {
            if (key && runId && window.sessionStorage) {
                sessionStorage.setItem(key, runId);
            }
        } catch (e) {}
    }

    function __carryClear(key) {
        try {
            if (key && window.sessionStorage) {
                sessionStorage.removeItem(key);
            }
        } catch (e) {}
    }

    function __resetCarryOverModal() {
        $("#carryover-processing").show();
        $("#carryover-error").hide().text('');
		$("#carryover-footer").hide();
		$(".carryover-close").hide();
		$("#carryover-leave").hide();
        $("#carryover-bar").css({width: '0%', background: '#337ab7'}).text('0%').attr('aria-valuenow', 0);
        $("#carryover-status").text('Starting carry over...');
        $("#carryover-retry").text('Retry carry over');
    }

    function __setCarryOverProgress(done, total, label) {
        var pct = total > 0 ? Math.round((done / total) * 100) : 0;
        $("#carryover-bar").css('width', pct + '%').text(pct + '%').attr('aria-valuenow', pct);
        $("#carryover-status").text(label);
    }

    function __showCarryOverError(message, retryLabel) {
        $("#carryover-processing").hide();
        $("#carryover-error").text(message).show();
        $("#carryover-retry").text(retryLabel || 'Retry carry over');
        $("#carryover-footer").show();
        $(".carryover-close").show();
    }

    function __finishCarryOver(message) {
        __setCarryOverProgress(1, 1, message || 'Carry over finished.');
        $("#carryover-bar").css('background', '#5cb85c');
        setTimeout(function() {
            location.reload();
        }, 1200);
    }

    function __carryOverWorkUrl(path) {
        var base = (typeof CarryOver_api === 'string' && CarryOver_api) ? CarryOver_api : '/ppa-cmis-carryover/';
        return base + path;
    }

    function __runCmisCarryOver(workUrl, statusUrl, payload, hooks) {
        hooks = hooks || {};
        if (typeof statusUrl !== 'string') {
            hooks = payload || {};
            payload = statusUrl || {};
            statusUrl = workUrl;
        }
        var runId = hooks.runId || __carryRead(hooks.storageKey);
        if (!runId || !/^[a-f0-9]{16}$/.test(runId)) {
            runId = __carryOverRunId();
        }
        __carryStore(hooks.storageKey, runId);
        var onlyStep = (typeof hooks.onlyStep === 'number') ? hooks.onlyStep : null;
		var seenTick = null;
		var stopped = false;
		var place = {step: onlyStep === null ? 0 : onlyStep, offset: 0};
		if (hooks.onRun) {
			hooks.onRun(runId);
		}
		function showLeave(show) {
			var button = $("#carryover-leave");
			if (!button.length || !hooks.approvalId) {
				return;
			}
			button.toggle(!!show);
		}
		function leaveQueue() {
			if (stopped) {
				return;
			}
			if (!window.confirm("Close this wait and return the form to New? You can approve it again later.")) {
				return;
			}
			stopped = true;
			showLeave(false);
			var body = $.extend({}, payload, {
				step: place.step,
				offset: place.offset || 0,
				runId: runId,
				action: "cancel",
				approvalId: hooks.approvalId,
				formTable: hooks.formTable,
				updatedBy: $.cookie("USER_ID")
			});
			$.wms.executeExternalPost(statusUrl, JSON.stringify(body)).done(function (result) {
				if (result && result.status === "CANCELLED") {
					__carryClear(hooks.storageKey);
					var audit = {
						created_by: $.cookie("USER_ID"),
						module: "CASELOAD",
						action: "Returned to New: Form: " + (hooks.formTable || "") + ", Field: " + (payload.field_office || "")
					};
					$.wms.executeExternalPost("/ppa-cmis-api_origin/wsv1/Cmis/AuditInsert", JSON.stringify(audit));
					location.reload();
					return;
				}
				stopped = false;
				if (result && (result.status === "RUNNING" || result.status === "ABSENT")) {
					showLeave(false);
					paint(null, result.message || "Carry over has started for this office.");
					resume(place.step, place.offset);
					return;
				}
				showLeave(true);
				paint(null, (result && result.message) ? result.message : "The form could not be returned to New. This office is still waiting.");
			});
		}
		$("#carryover-leave").off("click.carry").on("click.carry", leaveQueue);
        function paint(result, label) {
            if (hooks.setProgress) {
                hooks.setProgress(result, label);
                return;
            }
            if (!result) {
                if (label) {
                    $("#carryover-status").text(label);
                }
                return;
            }
            __setCarryOverProgress(result.done || 0, result.total || 1, label);
        }
        function fail(message, retryLabel, step, offset, startAgain) {
            showLeave(false);
            __carryRetry = function() {
                if (hooks.reset) {
                    hooks.reset();
                } else {
                    __resetCarryOverModal();
                }
                if (startAgain) {
                    place.step = step;
                    place.offset = offset || 0;
                    begin();
                } else {
                    resume(step, offset);
                }
            };
            if (hooks.onError) {
                hooks.onError(message, retryLabel);
            } else {
                __showCarryOverError(message, retryLabel || 'Retry carry over');
            }
        }
        function queuedText(result) {
            if (result && result.message) {
                return result.message;
            }
            var pos = (result && result.position) ? result.position : 1;
            if (pos <= 1) {
                return 'This office is next. The carry-over will start automatically—just keep this window open.';
            }
            var ahead = pos - 1;
            var offices = ahead === 1 ? '1 office ahead' : (ahead + ' offices ahead');
            return offices + ' of this one. The carry-over will start automatically—just keep this window open.';
        }
        function tableText(result) {
            var total = result.total || 1;
            var stepNo = (typeof result.step === 'number' ? result.step : 0) + 1;
            if (stepNo > total) {
                stepNo = total;
            }
            if (stepNo < 1) {
                stepNo = 1;
            }
            var name = result.label || 'this table';
            if (result.tableFinished) {
                var doneNo = result.done || stepNo;
                if (doneNo > total) {
                    doneNo = total;
                }
                return name + ' is done, table ' + doneNo + ' of ' + total + '.';
            }
            return 'Carrying over ' + name + ', table ' + stepNo + ' of ' + total + '.';
        }
        function succeed(result) {
            showLeave(false);
            if (result.finished) {
                __carryClear(hooks.storageKey);
                var finishedText = (result && result.message) ? String(result.message).replace('CARRYOVER SUCCESSFULLY', 'Carry over finished.') : 'Carry over finished.';
                if (hooks.onFinished) {
                    hooks.onFinished(result);
                } else {
                    __finishCarryOver(finishedText);
                }
                return;
            }
            if (result.ppisWait) {
                var waitMs = (typeof result.ppisWaitMs === 'number' && result.ppisWaitMs > 0) ? result.ppisWaitMs : 8000;
                paint(result, result.message || 'Form rows are saved. Sending docket numbers to PPIS in a few seconds.');
                setTimeout(function() { go(result.step, result.offset); }, waitMs);
                return;
            }
            paint(result, tableText(result));
            go(result.step, result.offset);
        }
        function follow(result, step, offset) {
            if (stopped) {
                return;
            }
            if (result && typeof result.step === "number") {
                place.step = result.step;
                place.offset = result.offset || 0;
            }
            if (!result || result.status === 'ERROR') {
                paint(null);
                setTimeout(function() { resume(step, offset); }, 2000);
                return;
            }
            if (result.status === 'CANCELLED') {
                stopped = true;
                showLeave(false);
                __carryClear(hooks.storageKey);
                if (hooks.approvalId) {
                    location.reload();
                }
                return;
            }
            if (result.status === 'BUSY' && result.reason === 'office') {
                fail(result.message || 'A carry over for this field office is already in progress.', 'Retry carry over', step, offset, true);
                return;
            }
            if (result.status === 'FAILED') {
                showLeave(false);
                fail(result.message || 'Carry over failed. Tables that already finished were saved.', result.label ? ('Retry ' + result.label) : 'Retry this table', typeof result.step === 'number' ? result.step : step, result.offset || 0);
                return;
            }
            if (result.finished) {
                succeed(result);
                return;
            }
            if (result.ready) {
                showLeave(false);
                go(typeof result.step === 'number' ? result.step : step, typeof result.offset === 'number' ? result.offset : offset);
                return;
            }
            if (result.status === 'QUEUED') {
                showLeave(true);
                paint(result, queuedText(result));
            } else {
                showLeave(false);
                paint(result, tableText(result));
            }
            setTimeout(function() { resume(typeof result.step === 'number' ? result.step : step, typeof result.offset === 'number' ? result.offset : offset); }, 2000);
        }
        function resume(step, offset) {
            if (stopped) {
                return;
            }
            place.step = step;
            place.offset = offset || 0;
            var body = $.extend({}, payload, {step: step, offset: offset || 0, runId: runId, action: 'status'});
            if (onlyStep !== null) {
                body.onlyStep = onlyStep;
            }
            $.wms.executeExternalPost(statusUrl, JSON.stringify(body)).done(function (result) {
                follow(result, step, offset);
            });
        }
        function begin() {
            if (stopped) {
                return;
            }
            var body = $.extend({}, payload, {step: place.step, offset: place.offset || 0, runId: runId, action: 'enqueue'});
            if (onlyStep !== null) {
                body.onlyStep = onlyStep;
            }
            $.wms.executeExternalPost(statusUrl, JSON.stringify(body)).done(function (result) {
                follow(result, place.step, place.offset || 0);
            });
        }
        function go(step, offset) {
            if (stopped) {
                return;
            }
            place.step = step;
            place.offset = offset || 0;
            var body = $.extend({}, payload, {step: step, offset: offset || 0, runId: runId});
            if (onlyStep !== null) {
                body.onlyStep = onlyStep;
            }
            paint(null);
            var posted = JSON.stringify(body);
            function send(url, canFallBack) {
            $.wms.executeExternalPost(url, posted).done(function (result) {
                if (stopped) {
                    return;
                }
                if ((!result || result.status === 'ERROR') && canFallBack && url !== statusUrl) {
                    send(statusUrl, false);
                    return;
                }
                if (result && typeof result.step === "number") {
                    place.step = result.step;
                    place.offset = result.offset || 0;
                }
                if (!result || result.status === 'ERROR') {
                    paint(null);
                    setTimeout(function() { resume(step, offset); }, 2000);
                    return;
                }
                if (result.status === 'CANCELLED') {
                    stopped = true;
                    showLeave(false);
                    __carryClear(hooks.storageKey);
                    if (hooks.approvalId) {
                        location.reload();
                    }
                    return;
                }
                if (result.status === 'QUEUED') {
                    showLeave(true);
                    paint(result, queuedText(result));
                    setTimeout(function() { resume(typeof result.step === 'number' ? result.step : step, typeof result.offset === 'number' ? result.offset : offset); }, 2000);
                    return;
                }
                if (result.status === 'BUSY') {
                    showLeave(false);
                    if (result.reason === 'office') {
                        fail(result.message || 'A carry over for this field office is already in progress.', 'Retry carry over', step, offset, true);
                        return;
                    }
                    paint(result, tableText(result));
                    setTimeout(function() { resume(typeof result.step === 'number' ? result.step : step, typeof result.offset === 'number' ? result.offset : offset); }, 2000);
                    return;
                }
                if (result.status !== 'SUCCESS') {
                    fail(result.message || 'Carry over failed. Tables that already finished were saved.', result.label ? ('Retry ' + result.label) : 'Retry this table', typeof result.step === 'number' ? result.step : step, typeof result.offset === 'number' ? result.offset : offset);
                    return;
                }
                if (!result.finished && result.step === step && Number(result.offset) === Number(offset || 0) && result.tick === seenTick) {
                    fail(result.message || 'Carry over did not advance. Tables that already finished were saved.', result.label ? ('Retry ' + result.label) : 'Retry this table', step, offset);
                    return;
                }
                seenTick = result.tick;
                succeed(result);
            });
            }
            send(workUrl, true);
        }
        begin();
    }

    function __nextCarryMonth(ym) {
        var parts = String(ym || '').split('-');
        var year = parseInt(parts[0], 10);
        var month = parseInt(parts[1], 10);
        if (!year || month < 1 || month > 12) {
            return '';
        }
        if (month === 12) {
            return (year + 1) + '-01';
        }
        var next = month + 1;
        return year + '-' + (next < 10 ? '0' + next : String(next));
    }

    function __expansionLabel(code) {
        var match = /^F(\d+)t(\d+)$/i.exec(code);
        if (!match) {
            return code;
        }
        return 'Form ' + match[1] + ' Table ' + match[2];
    }

    function __runExpansionCarryOver(items, officeId, yearMonth) {
        var saved = [];
        function go(index) {
            if (index >= items.length) {
                __finishCarryOver();
                return;
            }
            var label = __expansionLabel(items[index]);
            __setCarryOverProgress(index, items.length, 'Carrying over ' + label + ' (' + (index + 1) + ' of ' + items.length + ').');
            var body = {
                officeIdList: [officeId],
                yearMonthList: [yearMonth],
                formTableName: items[index]
            };
            $.wms.executeExternalPost(Expansion_api + items[index] + '/carryover', JSON.stringify(body)).done(function (result) {
                if (!result || result.status !== 'SUCCESS') {
                    var message = 'Carry over failed at ' + label + '.';
                    if (saved.length) {
                        var next = __nextCarryMonth(yearMonth);
                        message += ' ' + saved.join(', ') + (saved.length === 1 ? ' was saved' : ' were saved');
                        if (next) {
                            message += ' for ' + next;
                        }
                        message += '.';
                    }
                    __carryRetry = function() {
                        __resetCarryOverModal();
                        go(index);
                    };
                    __showCarryOverError(message, 'Retry ' + label);
                    return;
                }
                saved.push(label);
                __setCarryOverProgress(index + 1, items.length, label + ' complete (' + (index + 1) + ' of ' + items.length + ').');
                go(index + 1);
            });
        }
        go(0);
    }

    var __form_review = function(){
        $("#carryover-retry").off("click").on("click", function() {
            if (__carryRetry) {
                __carryRetry();
            }
        });
        console.log("------------")
        console.log('form lock review')

        // var yearMonth   = $.wms.urlParam('date')
        var officeId    = $.wms.urlParam('officeId')
        var form        = $.wms.urlParam('form')
        var page        = $.wms.urlParam('page')
        var size        = $.wms.urlParam('size')
        var field       = $.wms.urlParam('field')

        function carriedOffice(rowName, rowId) {
            function blank(value) {
                var text = String(value || "").trim();
                var lower = text.toLowerCase();
                return text === "" || lower === "all" || lower === "null" || lower === "undefined" || text === "0";
            }
            var name = blank(rowName) ? "" : String(rowName).trim();
            var id = blank(rowId) ? "" : String(rowId).trim();
            if (!name && !blank(field)) {
                name = String(field).trim();
            }
            if (!id && !blank(officeId)) {
                id = String(officeId).trim();
            }
            return {name: name, id: id};
        }

        var FI;
        if (officeId === "ALL") {
            FI = 0;
        }else {
            FI = officeId;
        }

        var payload = {
              "fieldOfficeId"   : FI,
              "formTable"       : form,
              "page"            : page,
              "size"            : size,
              "fieldOffice"     : field
            }
        // $('.rlist_tbody').empty();
        $.wms.executeExternalPost(Expansion_api+'form/approval-list',JSON.stringify(payload)).done(function (result) {
            console.log(result)

            var data = [];
            result.response.content.forEach(function(row){
                var officeName = row.fieldOfficeName || "";
                var officeKey = row.fieldOfficeId || "";
                var data = $.wms.upper($.wms.sanitize(row));
                var hide;
                if (data.approvalStatus === "NEW") {
                    hide = '';
                } else {
                    hide = 'hide'
                }
                $('#rlist_table').append("<tr>"+
                    "<td>"+data.formTable+"</td>"+
                    "<td>"+data.fieldOfficeName+"</td>"+
                    "<td>"+data.encodingMonth+"</td>"+
                    "<td>"+data.createdDate+"</td>"+
                    "<td>"+data.approvalDate+"</td>"+
                    "<td>"+data.approvalStatus+"</td>"+
                    "<td>"+data.remarks+"</td>"+
                    "<td align='center' class='options'> <button class='access_cppo_write btn btn-success btn-sm btn-approve "+hide+"' data-id='"+data.id+"' data-ym='"+data.encodingMonth+"' data-ft='"+data.formTable+"' data-fo='"+encodeURIComponent(officeName)+"' data-foid='"+encodeURIComponent(officeKey)+"'><i class='fa fa-check'></i> Approve</button> "+
                    "<button class='access_cppo_write btn btn-danger btn-sm btn-reject "+hide+"' data-id='"+data.id+"' data-ym='"+data.encodingMonth+"' data-ft='"+data.formTable+"' data-fo='"+encodeURIComponent(officeName)+"' data-foid='"+encodeURIComponent(officeKey)+"'><i class='fa fa-ban'></i> Reject</button> </td></tr>")
            });
            if ( $.fn.DataTable.isDataTable('#rlist_table') ) {
                $('#rlist_table').DataTable().destroy();
                $('#rlist_table tbody').empty();
            }

            var dtSensorList = $("#rlist_table").DataTable({
                dom: 'Blfrtip',
                "scrollX": true,
                buttons: [],
                "columns": [
                    { "width": "5%" },
                    { "width": "25%" },
                    { "width": "10%" },
                    { "width": "10%" },
                    { "width": "10%" },
                    { "width": "10%" },
                    { "width": "10%" },
                    { "width": "20%" },
                ],
                "drawCallback": function( settings ) {
                    $(".btn-approve").unbind("click").on("click",function(){
                        var data_id = $(this).data("id");
                        var data_ym = $(this).data("ym");
                        var data_form_table = $(this).data("ft");
                        var data_form_field_office = decodeURIComponent($(this).attr("data-fo") || "");
                        var data_form_office_id = decodeURIComponent($(this).attr("data-foid") || "");
                        console.log(data_id);
                        $("#modal-approve").modal();

                        $(".btnApprove").unbind("click").on("click",function(){
                            $(this).attr('disabled',true)
                            $(".modal-loader").removeClass("hidden")

                            var payload = {
                                approverId      : $.cookie("USER_ID"),
                                updatedBy       : $.cookie("USER_ID"),
                                remarks         : $("#remarks_a").val(),
                            }

                            $.wms.executeExternalPost(Expansion_api+'form/update/'+data_id+'?actionStatus=APPROVED',JSON.stringify(payload)).done(function (result) {
                                $("#modal-approve").modal('toggle')
                                $(".modal-loader").addClass("hidden")
                                $(".btnApprove").attr('disabled',false)
                                // location.reload();
                                $("#modal-carryover").modal();


                                var form = "Approved: Form: "+data_form_table+", Field: "+data_form_field_office+""
                                var payload = {
                                    "created_by" : $.cookie("USER_ID"),
                                    "module" : "CASELOAD",
                                    "action" : form
                                    
                                }
                                $.wms.executeExternalPost('/ppa-cmis-api_origin/wsv1/Cmis/AuditInsert',JSON.stringify(payload)).done(function (result) {
                                    
                                });

                                __resetCarryOverModal();
                                var carried = carriedOffice(data_form_field_office, data_form_office_id);
                                if (!carried.name || ((data_form_table !== "F5" && data_form_table !== "F21" && data_form_table !== "F50") && !carried.id)) {
                                    __showCarryOverError('This form has no field office, so its dockets were left where they are.');
                                    return;
                                }
                                switch(data_form_table){
                                    case "F5" :
                                        __runCmisCarryOver(__carryOverWorkUrl('wsv1/api/migrate_trigger?submit=yes'), '/ppa-cmis-api_origin/wsv1/api/migrate_trigger?submit=yes', {
                                            field_office: carried.name,
                                            Y_M: data_ym,
                                            officeId: carried.id
                                        }, {
                                            storageKey: 'cmis-carry:' + carried.name + ':' + data_ym + ':F5',
                                            approvalId: data_id,
                                            formTable: 'F5'
                                        });
                                    break;
                                    case "F21" :
                                        __runCmisCarryOver(__carryOverWorkUrl('wsv1/api/migrate_trigger_f21?submit=yes'), '/ppa-cmis-api_origin/wsv1/api/migrate_trigger_f21?submit=yes', {
                                            field_office: carried.name,
                                            Y_M: data_ym,
                                            officeId: carried.id
                                        }, {
                                            storageKey: 'cmis-carry:' + carried.name + ':' + data_ym + ':F21',
                                            approvalId: data_id,
                                            formTable: 'F21'
                                        });
                                    break;
                                    case "F44" :
                                        __runExpansionCarryOver(['F44t1', 'F44t3', 'F44t5', 'F44t7', 'F44t10', 'F44t12'], carried.id, data_ym);
                                    break;
                                    case "F45" :
                                        __runExpansionCarryOver(['F45t1', 'F45t3', 'F45t5', 'F45t7', 'F45t10', 'F45t12'], carried.id, data_ym);
                                    break;
                                    case "F50" :
                                        __finishCarryOver();
                                    break;
                                    case "F51" :
                                        __runExpansionCarryOver(['F51t1'], carried.id, data_ym);
                                    break;
                                    case "F53" :
                                        __runExpansionCarryOver(['F53t1', 'F53t3', 'F53t5', 'F53t7', 'F53t9'], carried.id, data_ym);
                                    break;
                                    default :
                                        __showCarryOverError('This form has no auto carry over.');
                                    break;
                                }
                            });
                        })
                    });

                    $(".btn-reject").unbind("click").on("click",function(){
                        var data_id = $(this).data("id");
                        var data_ym = $(this).data("ym");
                        var data_form_table = $(this).data("ft");
                        var data_form_field_office = decodeURIComponent($(this).attr("data-fo") || "");
                        console.log(data_id);
                        $("#modal-reject").modal();

                        $(".btnReject").unbind("click").on("click",function(){
                            $(this).attr('disabled',true)
                            $(".modal-loader").removeClass("hidden")

                            var payload = {
                                approverId      : $.cookie("USER_ID"),
                                updatedBy       : $.cookie("USER_ID"),
                                remarks         : $("#remarks_r").val(),
                            }

                            $.wms.executeExternalPost(Expansion_api+'form/update/'+data_id+'?actionStatus=REJECTED',JSON.stringify(payload)).done(function (result) {
                                $("#modal-reject").modal('toggle')
                                $(".modal-loader").addClass("hidden")
                                $(".btnReject").attr('disabled',false)
                                location.reload();
                            });

                            var form = "Reject: Form: "+data_form_table+", Field: "+data_form_field_office+""
                            var payload = {
                                "created_by" : approverId,
                                "module" : "CASELOAD",
                                "action" : form
                                
                            }
                            $.wms.executeExternalPost('/ppa-cmis-api_origin/wsv1/Cmis/AuditInsert',JSON.stringify(payload)).done(function (result) {

                            });
                        })
                    });
                }
            });
        console.log("------------")
        })        
    }

    function numberToLetters(num) {
        let letters = ''
        while (num >= 0) {
            letters = 'abcdefghijklmnopqrstuvwxyz'[num % 26] + letters
            num = Math.floor(num / 26) - 1
        }
        return letters
    }


    window.__runCmisCarryOver = __runCmisCarryOver;
    window.__carryOverWorkUrl = __carryOverWorkUrl;

    return {
        attachF5PCS : __attachF5PCS,
        attachF21PCS : __attachF21PCS,
        form_lock : __form_lock,
        form_review : __form_review,
        runCmisCarryOver : __runCmisCarryOver,
        carryOverWorkUrl : __carryOverWorkUrl,
    };
}());
