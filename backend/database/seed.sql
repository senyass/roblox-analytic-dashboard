INSERT INTO AssetTypes (asset_type, body_region)
VALUES
    -- Head
    ('HAT', 'HEAD'),
    ('CLASSIC_HEAD', 'HEAD'),
    ('FACE', 'HEAD'),
    ('HAIR_ACCESSORY', 'HEAD'),
    ('FACE_ACCESSORY', 'HEAD'),
    ('EYEBROW_ACCESSORY', 'HEAD'),
    ('DYNAMIC_HEAD', 'HEAD'),

    -- Torso
    ('CLASSIC_TSHIRT', 'TORSO'),
    ('CLASSIC_SHIRT', 'TORSO'),
    ('TORSO', 'TORSO'),
    ('LEFT_ARM', 'TORSO'),
    ('RIGHT_ARM', 'TORSO'),
    ('NECK_ACCESSORY', 'TORSO'),
    ('SHOULDER_ACCESSORY', 'TORSO'),
    ('FRONT_ACCESSORY', 'TORSO'),
    ('BACK_ACCESSORY', 'TORSO'),
    ('WAIST_ACCESSORY', 'TORSO'),
    ('TSHIRT_ACCESSORY', 'TORSO'),
    ('SHIRT_ACCESSORY', 'TORSO'),
    ('JACKET_ACCESSORY', 'TORSO'),
    ('SWEATER_ACCESSORY', 'TORSO'),

    -- Legs
    ('CLASSIC_PANTS', 'LEGS'),
    ('LEFT_LEG', 'LEGS'),
    ('RIGHT_LEG', 'LEGS'),
    ('PANTS_ACCESSORY', 'LEGS'),
    ('SHORTS_ACCESSORY', 'LEGS'),
    ('DRESS_SKIRT_ACCESSORY', 'LEGS'),

    -- Other
    ('MODEL', 'OTHER'),
    ('GEAR', 'OTHER'),
    ('PACKAGE', 'OTHER'),
    ('CLIMB_ANIMATION', 'OTHER'),
    ('FALL_ANIMATION', 'OTHER'),
    ('IDLE_ANIMATION', 'OTHER'),
    ('JUMP_ANIMATION', 'OTHER'),
    ('RUN_ANIMATION', 'OTHER'),
    ('SWIM_ANIMATION', 'OTHER'),
    ('WALK_ANIMATION', 'OTHER'),
    ('EMOTE_ANIMATION', 'OTHER'),
    ('MOOD_ANIMATION', 'OTHER'),
    ('CREATED_PLACE', 'OTHER'),
    ('PURCHASED_PLACE', 'OTHER')

ON CONFLICT(asset_type) DO UPDATE SET
    body_region = excluded.body_region
WHERE AssetTypes.body_region <> excluded.body_region;