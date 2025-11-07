
%% =======================================================
%% Helpdesk Platform Story Mapping (Justice Langene)
%% =======================================================

flowchart TD
    %% ============================
    %% CUSTOMER JOURNEY
    %% ============================
    subgraph A [Customer Journey]
        direction LR
        A1[DISCOVER PRODUCT] --> A2[ONBOARD INSTANTLY] --> A3[GET HELP INSTANTLY] --> A4[GET RESOLVED] --> A5[BUILD TRUST OVERTIME] --> A6[GET HELP INSTANTLY] --> A7[PREVENT ISSUES] --> A8[GET HELP INSTANTLY] --> A9[EXPAND USE CASES]
    end

    %% ============================
    %% PLATFORM CAPABILITIES
    %% ============================
    subgraph B [Platform Capabilities]
        direction LR
        B1[Frictionless Onboarding]
        B2[Instant Customer Resolution]
        B3[OMNICHANNEL BRAIN]
        B4[Basic Analytics]
        B5[Monetization (Trial + Pricing)]
        B6[PREDICTIVE SIGNAL ENGINE]
        B7[HUMANIZED AI PERSONALITY]
        B8[ENTERPRISE & EXPANSION]
    end

    %% ============================
    %% CUSTOMER SUCCESS STORIES
    %% ============================
    subgraph C [Customer Success Tools]
        direction LR
        C1[1-Click OAuth Integration]
        C2[AI Training Kickstart]
        C3[Widget Embed Generator]
    end

    %% ============================
    %% RELATIONSHIPS (DOTTED LINKS)
    %% ============================

    %% Capabilities → Journey
    B1 -.-> A1
    B2 -.-> A3
    B3 -.-> A4
    B4 -.-> A5
    B5 -.-> A6
    B6 -.-> A7
    B7 -.-> A8
    B8 -.-> A9

    %% Customer Success → Capabilities
    C1 -.-> B1
    C2 -.-> B6
    C3 -.-> B3

    %% ============================
    %% STYLING
    %% ============================
    classDef journey fill:#E1F5FE,stroke:#01579B,stroke-width:2px,color:#003b5c,font-weight:bold
    classDef capabilities fill:#F3E5F5,stroke:#4A148C,stroke-width:2px,color:#2e004f,font-weight:bold
    classDef success fill:#E8F5E9,stroke:#1B5E20,stroke-width:2px,color:#0d3b13,font-weight:bold

    class A1,A2,A3,A4,A5,A6,A7,A8,A9 journey
    class B1,B2,B3,B4,B5,B6,B7,B8 capabilities
    class C1,C2,C3 success
