import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { assessIncident } from '../services/assessmentEngine.js';
import { PRIORITY_RANK } from '../rules/actionCatalog.js';

function assertPriorityOrdered(actions) {
  for (let i = 1; i < actions.length; i += 1) {
    assert.ok(
      PRIORITY_RANK[actions[i - 1].priority] <= PRIORITY_RANK[actions[i].priority],
      `Expected ${actions[i - 1].priority} before ${actions[i].priority}`
    );
  }
  actions.forEach((action, index) => {
    assert.equal(action.number, index + 1);
  });
  const ids = actions.map((a) => a.id);
  assert.equal(new Set(ids).size, ids.length, 'Action IDs must be unique');
}

describe('Deterministic Incident Assessment Engine', () => {
  it('evaluates financial-fraud across multiple answer combinations', () => {
    const urgentResult = assessIncident({
      incidentId: 'financial-fraud',
      answers: {
        whenHappened: 'within-2-hours',
        moneyTransferred: 'yes',
        paymentMethod: 'upi',
        contactedBank: 'no',
        hasTransactionId: 'no',
      },
      language: 'en',
    });

    assert.equal(urgentResult.success, true);
    assert.equal(urgentResult.prioritySummary.highestPriority, 'URGENT');
    assertPriorityOrdered(urgentResult.actions);
    assert.ok(urgentResult.actions.some((a) => a.id === 'ff-contact-bank' && a.priority === 'URGENT'));
    assert.ok(urgentResult.actions.some((a) => a.id === 'ff-report-1930' && a.priority === 'URGENT'));
    assert.ok(urgentResult.actions.some((a) => a.id === 'ff-file-portal' && a.priority === 'URGENT'));
    assert.ok(
      urgentResult.actions.some(
        (a) => a.id === 'ff-preserve-evidence' && a.titleKey.includes('preserveEvidenceFindUtr')
      )
    );
    assert.ok(urgentResult.evidenceChecklist.some((e) => e.id === 'transaction-utr'));
    assert.ok(urgentResult.officialResources.some((r) => r.id === 'helpline-1930'));

    const attemptedResult = assessIncident({
      incidentId: 'financial-fraud',
      answers: {
        whenHappened: 'today',
        moneyTransferred: 'no',
        paymentMethod: 'card',
        contactedBank: 'yes',
        hasTransactionId: 'yes',
      },
      language: 'en',
    });
    assertPriorityOrdered(attemptedResult.actions);
    assert.ok(attemptedResult.actions.some((a) => a.id === 'ff-follow-up-bank'));
    assert.ok(!attemptedResult.actions.some((a) => a.id === 'ff-contact-bank'));
    assert.equal(attemptedResult.prioritySummary.highestPriority, 'HIGH');
  });

  it('evaluates otp-pin-shared and tailors financial vs non-financial services', () => {
    const bankOtp = assessIncident({
      incidentId: 'otp-pin-shared',
      answers: {
        credentialType: 'otp',
        serviceInvolved: 'bank-upi',
        contactedProvider: 'no',
      },
      language: 'en',
    });
    assertPriorityOrdered(bankOtp.actions);
    assert.ok(bankOtp.actions.some((a) => a.id === 'otp-contact-provider' && a.priority === 'URGENT'));
    assert.ok(bankOtp.actions.some((a) => a.id === 'otp-check-transactions' && a.priority === 'URGENT'));

    const emailOtp = assessIncident({
      incidentId: 'otp-pin-shared',
      answers: {
        credentialType: 'pin-or-password',
        serviceInvolved: 'email',
        contactedProvider: 'yes',
      },
      language: 'en',
    });
    assertPriorityOrdered(emailOtp.actions);
    assert.ok(emailOtp.actions.some((a) => a.id === 'otp-follow-up-provider'));
    assert.ok(!emailOtp.actions.some((a) => a.id === 'otp-check-transactions'));
  });

  it('evaluates suspicious-app compromise conditions conservatively', () => {
    const highRisk = assessIncident({
      incidentId: 'suspicious-app',
      answers: {
        installedUnfamiliarApp: 'yes-link-apk',
        grantedPermissions: 'yes',
        unusualBehavior: 'yes',
      },
      language: 'en',
    });
    assertPriorityOrdered(highRisk.actions);
    assert.ok(highRisk.actions.some((a) => a.id === 'app-disconnect-network' && a.priority === 'URGENT'));
    assert.ok(highRisk.actions.some((a) => a.id === 'app-revoke-permissions' && a.priority === 'URGENT'));
    assert.ok(highRisk.actions.some((a) => a.id === 'app-alert-bank' && a.priority === 'URGENT'));

    const lowRisk = assessIncident({
      incidentId: 'suspicious-app',
      answers: {
        installedUnfamiliarApp: 'no',
        grantedPermissions: 'no',
        unusualBehavior: 'no',
      },
      language: 'en',
    });
    assertPriorityOrdered(lowRisk.actions);
    assert.ok(!lowRisk.actions.some((a) => a.id === 'app-disconnect-network'));
    assert.equal(lowRisk.prioritySummary.highestPriority, 'HIGH');
  });

  it('evaluates online-threats and prioritises 112 when physical danger is indicated', () => {
    const emergencyThreat = assessIncident({
      incidentId: 'online-threats',
      answers: {
        receivingThreats: 'yes-repeated',
        demandingMoney: 'yes',
        hasScreenshots: 'no',
        immediateSafetyConcern: 'yes',
      },
      language: 'en',
    });
    assertPriorityOrdered(emergencyThreat.actions);
    assert.equal(emergencyThreat.actions[0].id, 'ot-emergency-safety');
    assert.equal(emergencyThreat.actions[0].link?.url, 'tel:112');
    assert.ok(emergencyThreat.actions.some((a) => a.id === 'ot-do-not-pay' && a.priority === 'URGENT'));
    assert.ok(emergencyThreat.actions.some((a) => a.id === 'ot-preserve-chats' && a.priority === 'URGENT'));

    const nonPhysical = assessIncident({
      incidentId: 'online-threats',
      answers: {
        receivingThreats: 'yes-recent',
        demandingMoney: 'no',
        hasScreenshots: 'yes',
        immediateSafetyConcern: 'no',
      },
      language: 'en',
    });
    assertPriorityOrdered(nonPhysical.actions);
    assert.ok(!nonPhysical.actions.some((a) => a.id === 'ot-emergency-safety'));
    assert.ok(!nonPhysical.actions.some((a) => a.id === 'ot-do-not-pay'));
  });

  it('handles missing answers safely across all 4 incidents', () => {
    for (const id of ['financial-fraud', 'otp-pin-shared', 'suspicious-app', 'online-threats']) {
      const res = assessIncident({ incidentId: id, answers: {}, language: 'en' });
      assert.ok(res.actions.length >= 4);
      assertPriorityOrdered(res.actions);
      assert.ok(res.evidenceChecklist.length >= 4);
      assert.ok(res.officialResources.length >= 2);
    }
  });

  it('produces complete translations in English, Kannada, and Hindi with safe fallback', () => {
    const enRes = assessIncident({ incidentId: 'financial-fraud', answers: { contactedBank: 'no' }, language: 'en' });
    const knRes = assessIncident({ incidentId: 'financial-fraud', answers: { contactedBank: 'no' }, language: 'kn' });
    const hiRes = assessIncident({ incidentId: 'financial-fraud', answers: { contactedBank: 'no' }, language: 'hi' });
    const fallbackRes = assessIncident({ incidentId: 'financial-fraud', answers: { contactedBank: 'no' }, language: 'unknown' });

    assert.notEqual(knRes.actions[0].title, enRes.actions[0].title);
    assert.notEqual(hiRes.actions[0].title, enRes.actions[0].title);
    assert.notEqual(knRes.prioritySummary.headline, enRes.prioritySummary.headline);
    assert.notEqual(hiRes.evidenceChecklist[0].label, enRes.evidenceChecklist[0].label);
    assert.equal(fallbackRes.actions[0].title, enRes.actions[0].title);
  });
});
